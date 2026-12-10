// Scans every file git tracks, the full git history, and the built app
// (dist/, if present) for things that must never be public: Supabase
// secret keys, JWT tokens (e.g. service_role keys), private keys, and
// committed .env files. Exits with an error if anything is found.
//
// Run: npm run check:secrets
import { execSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const PATTERNS = [
  { name: "Supabase secret key", re: /sb_secret_[A-Za-z0-9_-]{10,}/ },
  { name: "JWT token (could be a service_role key)", re: /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/ },
  { name: "private key", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: "database URL with a real password", re: /postgres(?:ql)?:\/\/[^:\s"'`]+:(?!postgres@)[^@\s"'`]{6,}@(?!127\.0\.0\.1|localhost)/ },
];

const problems = [];
const scan = (where, text) => {
  for (const { name, re } of PATTERNS) {
    const m = text.match(re);
    if (m) problems.push(`${where}: ${name} (${m[0].slice(0, 12)}…)`);
  }
};

// 1. Files git tracks right now.
const tracked = execSync("git ls-files", { encoding: "utf8" }).split("\n").filter(Boolean);
for (const file of tracked) {
  if (/(^|\/)\.env($|\.)/.test(file) && !file.endsWith(".env.example")) problems.push(`${file}: .env file is committed`);
  if (!existsSync(file) || statSync(file).size > 2_000_000) continue;
  const buf = readFileSync(file);
  if (buf.includes(0)) continue; // binary
  scan(file, buf.toString("utf8"));
}

// 2. Every past version of every file.
const history = execSync("git log --all -p --no-color", { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
scan("git history", history);

// 3. The built app, which is what browsers actually download.
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
if (existsSync("dist")) for (const f of walk("dist")) if (/\.(js|html|css|map)$/.test(f)) scan(f, readFileSync(f, "utf8"));

if (problems.length) {
  console.error("Possible secrets found:\n  " + problems.join("\n  "));
  process.exit(1);
}
console.log(`No secrets found (${tracked.length} tracked files, full git history${existsSync("dist") ? ", built app" : ""}).`);
