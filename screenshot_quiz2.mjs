import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = (name) => path.join(__dirname, `ss_${name}.png`);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 820, height: 820 });

await page.goto('http://localhost:5174');
await page.waitForSelector('.question-card', { timeout: 15000 });
await page.waitForTimeout(500);

// Answer Q1 correctly (pick option B — iracionalų, the correct one)
const options = page.locator('.option-card');
await options.nth(1).click();  // B
await page.waitForTimeout(500);
await page.screenshot({ path: OUT('correct_answer') });

// Next → Q2
await page.locator('.btn-next').click();
await page.waitForTimeout(600);
await page.screenshot({ path: OUT('q2_bg_shift') });

// Answer Q2, next, next few to show background progression
await options.nth(1).click();
await page.waitForTimeout(300);
await page.locator('.btn-next').click();
await page.waitForTimeout(600);
await page.screenshot({ path: OUT('q3_bg') });

await options.nth(0).click();
await page.waitForTimeout(300);
await page.locator('.btn-next').click();
await page.waitForTimeout(600);
await page.screenshot({ path: OUT('q4_bg') });

await options.nth(0).click();
await page.waitForTimeout(300);
await page.locator('.btn-next').click();
await page.waitForTimeout(600);
await page.screenshot({ path: OUT('q5_bg') });

await browser.close();
console.log('Done.');
