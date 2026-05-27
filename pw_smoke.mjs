import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://localhost:3847/');
await page.waitForTimeout(800);

// Go to setup
await page.locator('#btn-play').click();
await page.waitForTimeout(600);
await page.screenshot({ path: 'C:/Users/labco/AppData/Local/Temp/bball_setup.png' });
console.log('setup ok');

// Start game (bananas vs animals default)
await page.locator('#btn-start').click();
await page.waitForTimeout(1500);
await page.screenshot({ path: 'C:/Users/labco/AppData/Local/Temp/bball_play.png' });
console.log('play ok');

// Check if roll button exists
const rollBtn = await page.locator('#btn-roll').isVisible();
console.log('roll button visible:', rollBtn);

// Try rolling
if (rollBtn) {
  await page.locator('#btn-roll').click();
  await page.waitForTimeout(2500);
  await page.screenshot({ path: 'C:/Users/labco/AppData/Local/Temp/bball_after_roll.png' });
  console.log('after roll screenshot taken');
}

await browser.close();
