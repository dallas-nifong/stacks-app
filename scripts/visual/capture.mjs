// Walks through every screen of the app the way a person would (clicking,
// typing) and saves a full-page screenshot of each one.
//
// Usage: node scripts/visual/capture.mjs <output-folder> [base-url]
// Needs Google Chrome installed and the dev server running.
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { PNG } from "pngjs";

const outDir = process.argv[2];
const baseUrl = process.argv[3] || "http://localhost:5173";
if (!outDir) {
  console.error("Usage: node scripts/visual/capture.mjs <output-folder> [base-url]");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

// Book covers come from outside servers that sometimes fail or load slowly,
// which would make screenshots differ run to run. Swap every outside image
// for a solid-color stand-in whose color depends on the image's address,
// so each book still gets its own distinct "cover".
await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1|fonts\.)/, async (route) => {
  if (route.request().resourceType() !== "image") return route.continue();
  const url = route.request().url();
  let hash = 0;
  for (const ch of url) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const png = new PNG({ width: 20, height: 30 });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = hash & 255;
    png.data[i + 1] = (hash >> 8) & 255;
    png.data[i + 2] = (hash >> 16) & 255;
    png.data[i + 3] = 255;
  }
  await route.fulfill({ contentType: "image/png", body: PNG.sync.write(png) });
});

let step = 0;
const settle = async (ms = 900) => {
  await page.mouse.move(1430, 890); // park the mouse where nothing reacts to hover
  await page.waitForTimeout(ms);
};
const shot = async (name) => {
  await settle();
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.decode().catch(() => {})));
  });
  // The main column scrolls on its own, so a normal full-page screenshot
  // would only see its top. Let it grow to full height for the picture,
  // then put it back and scroll it to the top so every run starts alike.
  await page.addStyleTag({ content: "main { max-height: none !important; overflow: visible !important; }" });
  await page.evaluate(() => window.scrollTo(0, 0));
  const file = join(outDir, `${String(++step).padStart(2, "0")}-${name}.png`);
  await page.screenshot({ path: file, fullPage: true, animations: "disabled" });
  await page.evaluate(() => {
    document.querySelectorAll("style").forEach((s) => { if (s.textContent.includes("max-height: none !important")) s.remove(); });
    document.querySelector("main")?.scrollTo(0, 0);
    window.scrollTo(0, 0);
  });
  console.log("saved", file);
};
const nav = (label) => page.locator("aside nav button", { hasText: label }).click();
const waitForToast = () => page.waitForTimeout(2700);
const closeModal = () => page.mouse.click(5, 5);
const openBook = (title) => page.locator("main h3", { hasText: new RegExp(`^${title}$`) }).first().click();
const shelfButton = (label) => page.locator("button", { hasText: new RegExp(`^${label}$`) }).last();

await page.goto(baseUrl, { waitUntil: "networkidle" });
await shot("welcome");
await page.getByRole("button", { name: "Start Exploring" }).click();
await shot("discover");

await page.getByRole("button", { name: "Cozy" }).click();
await shot("discover-mood-cozy");
await page.getByRole("button", { name: "Cozy" }).click();
await page.getByRole("button", { name: "Sci-Fi" }).click();
await shot("discover-genre-scifi");
await page.getByRole("button", { name: "Sci-Fi" }).click();
await page.getByPlaceholder("Search books or authors...").fill("zzzz");
await shot("discover-no-results");
await page.getByPlaceholder("Search books or authors...").fill("");

await openBook("Project Hail Mary");
await shot("modal-plain");
await shelfButton("Currently Reading").click();
await waitForToast();
await page.locator('input[type="range"]').fill("200");
await shot("modal-reading-with-progress");
await closeModal();

await openBook("Circe");
await shelfButton("Read").click();
await waitForToast();
await shot("modal-read");
await closeModal();

await openBook("Dune");
await shelfButton("Did Not Finish").click();
await closeModal();
await openBook("Piranesi");
await shelfButton("Want to Read").click();
await waitForToast();
await closeModal();
await shot("discover-with-shelf-badges");

await nav("My Shelves");
await shot("shelves");
await nav("Reading Stats");
await shot("stats");
await nav("Talks");
await shot("talks");

await nav("Book Clubs");
await shot("clubs");
await page.getByRole("button", { name: "Join Club" }).first().click();
await waitForToast();
await shot("clubs-joined");
await page.locator("main h3", { hasText: "Mythic Retellings" }).click();
await shot("club-detail");
await page.getByRole("button", { name: "← Back to clubs" }).click();
await page.locator("main h3", { hasText: "First Contact" }).click();
await shot("club-detail-not-joined");
await page.getByRole("button", { name: "← Back to clubs" }).click();

await nav("Trusted Voices");
await shot("voices");
await page.getByRole("button", { name: "Trust", exact: true }).first().click();
await page.getByRole("button", { name: "Trust", exact: true }).first().click();
await waitForToast();
await shot("voices-trusted");
await nav("Discover");
await shot("discover-with-trusted-ratings");

await page.locator("aside").getByText("⚙").click();
await shot("profile");
await page.getByRole("button", { name: "Edit Profile" }).click();
await shot("profile-editing");

await browser.close();
