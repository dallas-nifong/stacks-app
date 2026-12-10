// Compares two folders of screenshots pixel by pixel.
// Usage: node scripts/visual/compare.mjs <before-folder> <after-folder> [diff-folder]
// Exits with an error if any screenshot differs by even one pixel.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const [beforeDir, afterDir, diffDir] = process.argv.slice(2);
if (!beforeDir || !afterDir) {
  console.error("Usage: node scripts/visual/compare.mjs <before> <after> [diff-folder]");
  process.exit(1);
}
if (diffDir) mkdirSync(diffDir, { recursive: true });

const before = readdirSync(beforeDir).filter((f) => f.endsWith(".png")).sort();
const after = new Set(readdirSync(afterDir).filter((f) => f.endsWith(".png")));
let failures = 0;

for (const file of before) {
  if (!after.has(file)) {
    console.log(`MISSING  ${file}`);
    failures++;
    continue;
  }
  const a = PNG.sync.read(readFileSync(join(beforeDir, file)));
  const b = PNG.sync.read(readFileSync(join(afterDir, file)));
  if (a.width !== b.width || a.height !== b.height) {
    console.log(`SIZE     ${file}  ${a.width}x${a.height} vs ${b.width}x${b.height}`);
    failures++;
    continue;
  }
  const diff = new PNG({ width: a.width, height: a.height });
  const changed = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0 });
  if (changed > 0) {
    console.log(`DIFFERS  ${file}  ${changed} pixels`);
    if (diffDir) writeFileSync(join(diffDir, file), PNG.sync.write(diff));
    failures++;
  } else {
    console.log(`SAME     ${file}`);
  }
}
for (const file of after) if (!before.includes(file)) console.log(`EXTRA    ${file}`);

console.log(failures === 0 ? `\nAll ${before.length} screenshots identical.` : `\n${failures} screenshot(s) differ.`);
process.exit(failures === 0 ? 0 : 1);
