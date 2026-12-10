// Helpers for the security tests. They run against a private copy of
// Supabase on this computer (started with `npm run db:start`), never
// against the real project.
import { execSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import pg from "pg";

export const TEST_PASSWORD = "correct-horse-battery";
export const TEST_EMAIL_DOMAIN = "stacks.test";

let cached;
export function localSupabase() {
  if (cached) return cached;
  let status;
  try {
    status = JSON.parse(execSync("supabase status -o json", { stdio: ["ignore", "pipe", "ignore"] }).toString());
  } catch {
    throw new Error("Local Supabase isn't running. Start it with: npm run db:start");
  }
  const url = new URL(status.API_URL);
  const db = new URL(status.DB_URL);
  if (!["127.0.0.1", "localhost"].includes(url.hostname) || !["127.0.0.1", "localhost"].includes(db.hostname)) {
    throw new Error("Refusing to run security tests against anything but local Supabase.");
  }
  cached = { url: status.API_URL, publishableKey: status.PUBLISHABLE_KEY, dbUrl: status.DB_URL };
  return cached;
}

// A browser-like client using only the publishable key, exactly like the app.
export function newClient() {
  const { url, publishableKey } = localSupabase();
  return createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

// Direct database connection as the database owner, used only to set up
// and inspect test data (e.g. confirm an email without opening the inbox).
export async function withDb(fn) {
  const client = new pg.Client({ connectionString: localSupabase().dbUrl });
  await client.connect();
  try {
    return await fn(client);
  } finally {
    await client.end();
  }
}

export function uniqueHandle(prefix = "t") {
  return `${prefix}_${randomBytes(5).toString("hex")}`.slice(0, 20);
}

export function uniqueEmail() {
  return `test-${randomBytes(6).toString("hex")}@${TEST_EMAIL_DOMAIN}`;
}

export async function signUp({ handle = uniqueHandle(), email = uniqueEmail(), password = TEST_PASSWORD, displayName = "Test Reader" } = {}) {
  const client = newClient();
  const result = await client.auth.signUp({ email, password, options: { data: { handle, display_name: displayName } } });
  return { client, email, handle, password, ...result };
}

export async function confirmEmail(email) {
  await withDb((db) => db.query("update auth.users set email_confirmed_at = now() where email = $1", [email]));
}

// Signs up, confirms the email, and logs in. Returns a logged-in client.
export async function createReader(opts) {
  const s = await signUp(opts);
  if (s.error) throw s.error;
  await confirmEmail(s.email);
  const { data, error } = await s.client.auth.signInWithPassword({ email: s.email, password: s.password });
  if (error) throw error;
  return { client: s.client, id: data.user.id, email: s.email, handle: s.handle };
}

export async function deleteTestUsers() {
  await withDb((db) => db.query("delete from auth.users where email like $1", [`%@${TEST_EMAIL_DOMAIN}`]));
}
