// Full-loop playtest for The Launch Day Letter.
// Usage: node scripts/playtest.mjs --base-url <url> --out-dir <dir>
import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { PNG } from 'pngjs';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--')
    ? process.argv[i + 1]
    : fallback;
};

const baseUrl = arg('base-url', 'http://127.0.0.1:8000/games/launch-day-letter/');
const outDir = arg('out-dir', 'shots');

const viewports = [
  { name: 'phone', width: 390, height: 844, deviceScaleFactor: 2, hasTouch: true, isMobile: true },
  { name: 'desktop', width: 1440, height: 900, deviceScaleFactor: 1, hasTouch: false, isMobile: false },
];

const letter = `Dear Eli,

You will not believe what is happening in Titusville. The Saturn V rocket lifted off and headed to the moon.

Your friend,
Nia`;

const label = `This letter tells us how children watched the Apollo 11 launch in 1969. It shows that space travel was a big event that brought families together.`;

async function checkNonBlank(file, minColors = 12) {
  const png = PNG.sync.read(await fs.readFile(file));
  const colors = new Set();
  let nonWhite = 0;
  let total = 0;
  for (let i = 0; i < png.data.length; i += 4) {
    if (png.data[i + 3] === 0) continue;
    const r = png.data[i];
    const g = png.data[i + 1];
    const b = png.data[i + 2];
    colors.add(`${r},${g},${b}`);
    if (r < 245 || g < 245 || b < 245) nonWhite++;
    total++;
  }
  if (colors.size < minColors) {
    throw new Error(`${path.basename(file)} is too flat: only ${colors.size} colors`);
  }
  if (total === 0 || nonWhite / total < 0.02) {
    throw new Error(`${path.basename(file)} is mostly blank: ${((nonWhite / total) * 100).toFixed(1)}% non-white`);
  }
  return { colors: colors.size, nonWhiteRatio: Number((nonWhite / total).toFixed(3)) };
}

async function clickButton(page, name, timeout = 10000) {
  await page.getByRole('button', { name }).first().click({ timeout });
}

async function waitText(page, text, timeout = 10000) {
  await page.getByText(text, { exact: false }).first().waitFor({ state: 'visible', timeout });
}

const browser = await chromium.launch();
const results = [];
const summary = { baseUrl, viewports: [] };

try {
  await fs.mkdir(outDir, { recursive: true });

  for (const vp of viewports) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.deviceScaleFactor,
      hasTouch: vp.hasTouch,
      isMobile: vp.isMobile,
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(`pageerror: ${error}`));
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });

    await page.goto(baseUrl, { waitUntil: 'load', timeout: 30000 });
    await page.getByRole('button', { name: /Start the job/ }).first().waitFor({ state: 'visible', timeout: 10000 });

    const titleFile = path.join(outDir, `title-${vp.name}.png`);
    await page.screenshot({ path: titleFile, fullPage: false });
    const titleMetrics = await checkNonBlank(titleFile);

    await clickButton(page, /Start the job/);
    await clickButton(page, /Read Nia/);
    await clickButton(page, /Investigate 3 sources/);

    for (let i = 0; i < 3; i += 1) {
      if (i === 0) {
        // Deliberate wrong answer, then the correct retry.
        await page.locator('.option').nth(1).click();
        await waitText(page, /Try again\./);
        await page.locator('.option').first().click();
      } else {
        await page.locator('.option').first().click();
      }
      await waitText(page, /That.s right\./);
      if (i < 2) {
        await clickButton(page, /Next source/);
      } else {
        await clickButton(page, /Write Nia/);
      }
    }

    await page.locator('#letter').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('#letter').fill(letter);
    await clickButton(page, /Check my letter/);
    await waitText(page, /Your letter is ready\./);
    await clickButton(page, /Deliver the letter/);
    await page.getByRole('heading', { name: /The letter is on its way/ }).first().waitFor({ state: 'visible', timeout: 10000 });
    await clickButton(page, /Add the letter to the museum/);

    await page.locator('#label').waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('#label').fill(label);
    await clickButton(page, /Check my label/);
    await waitText(page, /Your label is ready\./);
    await clickButton(page, /Seal the exhibit/);

    await page.getByRole('heading', { name: /The Launch Day Letter is ready/ }).first().waitFor({ state: 'visible', timeout: 10000 });
    await page.locator('.completion-seal').waitFor({ state: 'visible', timeout: 10000 });
    const badgeCount = await page.locator('.badge-row .badge').count();
    if (badgeCount !== 4) throw new Error(`expected 4 completion badges, found ${badgeCount}`);

    await page.locator('.complete-card').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const completionFile = path.join(outDir, `completion-${vp.name}.png`);
    await page.screenshot({ path: completionFile, fullPage: false });
    const completionMetrics = await checkNonBlank(completionFile);

    if (errors.length) throw new Error(`${vp.name} console/page errors:\n${errors.join('\n')}`);

    results.push({
      viewport: vp.name,
      title: titleMetrics,
      completion: completionMetrics,
      badges: badgeCount,
      consoleErrors: errors.length,
    });
    summary.viewports.push(results[results.length - 1]);
    await context.close();
  }
} finally {
  await browser.close();
}

summary.results = results;
console.log(JSON.stringify(summary, null, 2));