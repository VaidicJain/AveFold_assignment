import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const root = process.cwd();
const output = path.join(root, "test-results");
const base = "http://localhost:3210";
const server = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "-p", "3210"], {
  cwd: root, stdio: "pipe",
});
let browser;
try {
  await mkdir(output, { recursive: true });
  for (let attempt = 0; ; attempt++) {
    try { if ((await fetch(base)).ok) break; } catch { /* Wait for the production server. */ }
    if (attempt === 100 || server.exitCode !== null) throw new Error("Production server did not start");
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  browser = await chromium.launch(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH, headless: true }
    : { channel: "chrome", headless: true });
  const context = await browser.newContext({ colorScheme: "dark", acceptDownloads: true });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "warning" || message.type() === "error") errors.push(message.text());
  });
  await page.addInitScript(() => {
    requestAnimationFrame(() => { window.__firstFrameTheme = document.documentElement.dataset.theme; });
    document.addEventListener("DOMContentLoaded", () => {
      window.__initialTheme = document.documentElement.dataset.theme;
    });
  });
  await page.goto(base);
  assert.equal(await page.evaluate(() => window.__initialTheme), "dark");
  await page.waitForFunction(() => window.__firstFrameTheme !== undefined);
  assert.equal(await page.evaluate(() => window.__firstFrameTheme), "dark");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  const toggle = page.locator(".theme-toggle");
  await toggle.click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  assert.equal(await page.evaluate(() => window.__initialTheme), "light");
  await toggle.click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.waitForTimeout(5200);
  const copy = page.getByRole("button", { name: "Copy Email" });
  await copy.click();
  await page.getByText("Email copied!", { exact: true }).waitFor();
  assert.equal(await page.getByRole("status").textContent(), "Email copied!");
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "vaidicdevelops@gmail.com");
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
    const original = document.execCommand.bind(document);
    document.execCommand = (command) => {
      window.__fallbackUsed = command;
      return original(command);
    };
  });
  await copy.click();
  await page.waitForFunction(() => window.__fallbackUsed === "copy");
  assert.equal(await page.evaluate(() => window.__fallbackUsed), "copy");
  assert.equal(await page.getByRole("status").textContent(), "Email copied!");
  await page.evaluate(() => { document.execCommand = () => false; });
  await copy.click();
  await page.getByText("Could not copy email.", { exact: true }).waitFor();
  assert.equal(await page.getByRole("status").textContent(), "Could not copy email.");
  await page.waitForTimeout(2200);
  assert.equal(await page.getByRole("status").textContent(), "");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download Resume" }).click();
  const download = await downloadPromise;
  assert.equal(download.suggestedFilename(), "Vaidic_Jain_Resume.pdf");
  const downloaded = path.join(output, download.suggestedFilename());
  await download.saveAs(downloaded);
  const pdf = await readFile(downloaded);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.deepEqual(pdf, await readFile(path.join(root, "public", download.suggestedFilename())));
  for (const [name, url] of [
    ["GitHub", "https://github.com/VaidicJain"],
    ["LinkedIn", "https://www.linkedin.com/in/vaidicjain"],
  ]) {
    await context.route(url, (route) => route.fulfill({ contentType: "text/plain", body: name }));
    const popupPromise = context.waitForEvent("page");
    await page.getByRole("link", { name, exact: true }).click();
    const popup = await popupPromise;
    await popup.waitForLoadState();
    assert.equal(popup.url(), url);
    await popup.close();
  }
  await page.locator("body").click({ position: { x: 1, y: 1 } });
  await page.keyboard.press("Tab");
  assert.equal(await toggle.evaluate((element) => element === document.activeElement), true);
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  for (const name of ["GitHub", "LinkedIn", "Download Resume", "Copy Email"]) {
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.textContent), name);
  }
  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const theme of ["light", "dark"]) {
      if (await page.locator("html").getAttribute("data-theme") !== theme) await toggle.click();
      const layout = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        scroll: document.documentElement.scrollWidth,
        portrait: document.querySelector(".portrait-art").getBoundingClientRect().toJSON(),
        panel: document.querySelector(".portrait-panel").getBoundingClientRect().toJSON(),
        info: document.querySelector(".info-panel").getBoundingClientRect().toJSON(),
        pre: document.querySelector(`.ascii-${document.documentElement.dataset.theme}`).getBoundingClientRect().toJSON(),
        preScroll: document.querySelector(`.ascii-${document.documentElement.dataset.theme}`).scrollWidth,
      }));
      assert.ok(layout.scroll <= layout.viewport, `Horizontal overflow at ${width} ${theme}`);
      assert.ok(layout.preScroll <= layout.pre.width + 1, `Portrait overflow at ${width}`);
      assert.ok(width < 900 ? layout.info.top >= layout.panel.bottom : layout.info.left >= layout.panel.right);
      if (width === 320 || width === 768) {
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(output, `layout-${width}-${theme}.png`), fullPage: true });
      }
      if (width === 1440) {
        await page.waitForFunction(() => document.querySelector(".role-line > span[aria-hidden]")?.textContent?.length > 10);
        await page.locator(".profile-card").screenshot({ path: path.join(output, `card-${theme}.png`) });
      }
    }
    console.log(`PASS layout ${width}px, both themes`);
  }
  // Check the full role cycle on a fresh page.
  await page.reload();
  const role = page.locator(".role-line > span[aria-hidden]");
  for (const [delay, expected] of [[2600, "Software Engineer"], [4000, "Frontend Engineer"], [4000, "Full-Stack Builder"]]) {
    await page.waitForTimeout(delay);
    assert.ok((await role.textContent()).includes(expected), `Missing role: ${expected}`);
  }
  const reduced = await browser.newContext({ reducedMotion: "reduce", colorScheme: "light" });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(base);
  assert.equal(await reducedPage.locator("html").getAttribute("data-theme"), "light");
  assert.ok((await reducedPage.locator(".role-line").textContent()).includes("Software Engineer"));
  assert.equal(await reducedPage.locator(".scan-band").evaluate((el) => getComputedStyle(el).display), "none");
  await reduced.close();
  const blocked = await browser.newContext({ colorScheme: "dark" });
  await blocked.addInitScript(() => {
    Storage.prototype.getItem = () => { throw new Error("Storage blocked"); };
    Storage.prototype.setItem = () => { throw new Error("Storage blocked"); };
  });
  const blockedPage = await blocked.newPage();
  await blockedPage.goto(base);
  assert.equal(await blockedPage.locator("html").getAttribute("data-theme"), "dark");
  await blockedPage.locator(".theme-toggle").click();
  assert.equal(await blockedPage.locator("html").getAttribute("data-theme"), "light");
  await blocked.close();
  assert.deepEqual(errors, []);
  await context.close();
  console.log("PASS theme, persistence, system preference, copy, fallback, toast, download, links, keyboard, roles and reduced motion");
} finally {
  await browser?.close();
  server.kill();
}
