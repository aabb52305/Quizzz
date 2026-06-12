import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = (name) => path.join(__dirname, `screenshot_${name}.png`);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 820, height: 900 });

// 1. Loading screen
await page.goto('http://localhost:5174');
await page.screenshot({ path: OUT('01_loading') });

// 2. Wait for first question
await page.waitForSelector('.question-card', { timeout: 15000 });
await page.waitForTimeout(700);
await page.screenshot({ path: OUT('02_first_question') });

// 3. Select an answer
await page.locator('.option-card').first().click();
await page.waitForTimeout(600);
await page.screenshot({ path: OUT('03_answer_selected') });

// 4. Click Next to go to question 2
const nextBtn = page.locator('.btn-next');
await nextBtn.waitFor();
await nextBtn.click();
await page.waitForTimeout(700);
await page.screenshot({ path: OUT('04_question_2') });

// 5. Answer Q2
await page.locator('.option-card').nth(2).click();
await page.waitForTimeout(500);
await page.screenshot({ path: OUT('05_q2_answered') });

await browser.close();
console.log('Done.');
