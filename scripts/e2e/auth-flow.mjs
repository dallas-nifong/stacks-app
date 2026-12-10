// End-to-end walk through sign-up, email confirmation, profile editing,
// logout, password reset, and login, in a real (headless) Chrome.
//
// Needs: Google Chrome, local Supabase (npm run db:start), and the app
// running against it (npm run dev). Run: npm run test:e2e [screenshot-folder]
// Uses the local Supabase test inbox (Mailpit) to read emails.
import { chromium } from "playwright-core";
import pg from "pg";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { mkdirSync } from "node:fs";

const OUT = process.argv[2] || join(tmpdir(), "stacks-auth-flow");
mkdirSync(OUT, { recursive: true });
const APP = "http://localhost:5173";
const MAIL = "http://127.0.0.1:54324";
const EMAIL = `dallas-${Date.now()}@stacks.test`;
const PASS1 = "first-test-passphrase";
const PASS2 = "second-test-passphrase";

const db = new pg.Client("postgresql://postgres:postgres@127.0.0.1:54322/postgres");
await db.connect();
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1280, height: 860 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
let n = 0;
const shot = async (name) => {
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/${String(++n).padStart(2, "0")}-${name}.png` });
  console.log("shot", name, "@", new URL(page.url()).pathname);
};
const check = (cond, msg) => { console.log(cond ? "PASS" : "FAIL", msg); if (!cond) process.exitCode = 1; };

async function latestLink(to, kind) {
  for (let i = 0; i < 20; i++) {
    const list = await fetch(`${MAIL}/api/v1/search?query=${encodeURIComponent(`to:"${to}"`)}`).then((r) => r.json());
    const msgs = (list.messages || []).filter((m) => kind === "any" || m.Subject.toLowerCase().includes(kind));
    if (msgs.length) {
      const msg = await fetch(`${MAIL}/api/v1/message/${msgs[0].ID}`).then((r) => r.json());
      const href = msg.HTML.match(/href="([^"]+)"/)[1].replaceAll("&amp;", "&");
      return { href, subject: msgs[0].Subject };
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`no ${kind} email for ${to}`);
}

// 1. Landing
await page.goto(APP);
await shot("landing");
check(await page.getByText("Where your next favorite book finds you.").isVisible(), "tagline on landing");

// 2. Signed-out visitors are sent back to the landing page
await page.goto(`${APP}/profile`);
await page.waitForTimeout(500);
check(new URL(page.url()).pathname === "/", "signed-out /profile redirects to landing");

// 3. Sign up form and its live rules
await page.getByRole("button", { name: "Create your account" }).click();
await shot("signup-empty");
await page.getByLabel("Handle").fill("Stacks_Team");
await page.getByLabel("Password").fill("short");
await shot("signup-reserved-and-short");
check(await page.getByText("That handle is reserved").isVisible(), "reserved handle message");
check(await page.getByText("(5/10)").isVisible(), "password counter shows 5/10");
check(await page.getByRole("button", { name: "Create account" }).isDisabled(), "submit disabled while invalid");

const HANDLE = `dallas_${Date.now().toString().slice(-6)}`;
await page.getByLabel("Your name").fill("Dallas");
await page.getByLabel("Handle").fill(HANDLE);
await page.getByLabel("Email").fill(EMAIL);
await page.getByLabel("Password").fill(PASS1);
await shot("signup-valid");
await page.getByRole("button", { name: "Create account" }).click();
await page.getByText("Check your email").waitFor();
await shot("signup-check-email");

// 4. Can't log in before confirming
await page.goto(`${APP}/login`);
await page.getByLabel("Email").fill(EMAIL);
await page.getByLabel("Password").fill(PASS1);
await page.getByRole("button", { name: "Log in" }).click();
await page.getByText("Please confirm your email first").waitFor();
await shot("login-unconfirmed");

// 5. Confirm via the emailed link -> signed in
const confirm = await latestLink(EMAIL, "confirm");
console.log("confirmation email:", confirm.subject);
await page.goto(confirm.href);
await page.waitForURL(/\/discover$/);
await shot("signed-in-discover");
check(await page.locator("aside").getByText("Dallas", { exact: true }).isVisible(), "sidebar shows real name");
check(await page.locator("aside").getByText(`@${HANDLE}`).isVisible(), "sidebar shows real handle");

// 6. Profile: edit, reserved handle rejected, save
await page.locator("aside").getByText("⚙").click();
await shot("profile");
await page.getByRole("button", { name: "Edit Profile" }).click();
await page.locator("textarea").fill("Mostly reading on the train.");
await page.getByRole("button", { name: "🦉" }).click();
const handleInput = page.locator('input[maxlength="20"]');
await handleInput.fill("official_dallas");
await shot("profile-edit-reserved");
check(await page.getByText("That handle is reserved").isVisible(), "profile shows reserved handle message");
await handleInput.fill(`${HANDLE}_r`.slice(0, 20));
await page.getByRole("button", { name: "Done" }).click();
await page.getByText("Profile saved").waitFor();
await shot("profile-saved");
const row = (await db.query("select p.* from public.profiles p join auth.users u on u.id = p.id where u.email = $1", [EMAIL])).rows[0];
check(row.bio === "Mostly reading on the train." && row.avatar === "🦉", "bio and avatar saved to database");
check(row.is_private === true, "profile private by default");
await page.getByRole("button", { name: /^Public/ }).click();
await page.getByText("Settings saved").waitFor();
const row2 = (await db.query("select is_private from public.profiles where id = $1", [row.id])).rows[0];
check(row2.is_private === false, "visibility change saved");
await page.getByRole("button", { name: /^Private/ }).click();
await page.waitForTimeout(800);

// 7. Talks coming soon
await page.locator("aside nav button", { hasText: "Talks" }).click();
await shot("talks-coming-soon");

// 8. Reload keeps you signed in
await page.reload();
await page.waitForTimeout(1000);
check(new URL(page.url()).pathname === "/talks", "still signed in after reload");

// 9. Log out
await page.locator("aside").getByText("⚙").click();
await page.getByRole("button", { name: "Log out" }).click();
await page.getByRole("button", { name: "Create your account" }).waitFor();
check(new URL(page.url()).pathname === "/", "logout returns to landing");

// 10. Forgot password -> email -> reset
await page.goto(`${APP}/login`);
await page.getByText("Forgot password?").click();
await page.getByLabel("Email").fill(EMAIL);
await page.getByRole("button", { name: "Send reset link" }).click();
await page.getByText("If there's a Stacks account").waitFor();
await shot("forgot-sent");
const reset = await latestLink(EMAIL, "reset");
console.log("reset email:", reset.subject);
await page.goto(reset.href);
await page.waitForURL(/\/reset-password/);
await page.getByText("Choose a new password").waitFor();
await shot("reset-form");
await page.getByLabel("New password").fill(PASS2);
await page.getByRole("button", { name: "Save new password" }).click();
await page.getByText("Password updated").waitFor();
await shot("reset-done");
await page.getByRole("button", { name: "Continue to Stacks" }).click();
await page.waitForURL(/\/discover$/);

// 11. Old password fails, new one works
await page.locator("aside").getByText("⚙").click();
await page.getByRole("button", { name: "Log out" }).click();
await page.getByRole("button", { name: "Create your account" }).waitFor();
await page.goto(`${APP}/login`);
await page.getByLabel("Email").fill(EMAIL);
await page.getByLabel("Password").fill(PASS1);
await page.getByRole("button", { name: "Log in" }).click();
await page.getByText("Email or password is incorrect.").waitFor();
await shot("login-old-password");
await page.getByLabel("Password").fill(PASS2);
await page.getByRole("button", { name: "Log in" }).click();
await page.waitForURL(/\/discover$/);
check(true, "logged in with new password");

// 12. A used reset link no longer works
await page.locator("aside").getByText("⚙").click();
await page.getByRole("button", { name: "Log out" }).click();
await page.getByRole("button", { name: "Create your account" }).waitFor();
await page.goto(reset.href);
await page.waitForTimeout(1500);
await shot("reset-link-reused");
check(await page.getByText("Link expired").isVisible(), "used reset link is rejected");

check(errors.length === 0, `no page errors ${errors.length ? JSON.stringify(errors) : ""}`);
await db.query("delete from auth.users where email = $1", [EMAIL]);
await browser.close();
await db.end();
