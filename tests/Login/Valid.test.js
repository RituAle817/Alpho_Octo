const { test, expect, chromium } = require('@playwright/test');
test('Login to AlphaOcto in Chrome', async () => {

  // Launch Chrome explicitly
  const browser = await chromium.launch({
    channel: 'chrome', // <-- use installed Google Chrome
    headless: false   // <-- set false so you can see the browser
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  // 1️⃣ Go to login page
  await page.goto('https://app.alphaocto.com/login');

  // 2️⃣ Wait for page to load
  await page.waitForLoadState('load');

  // 3️⃣ Fill in email
  await page.fill('#email', 'qa.ultrabyte@gmail.com');

  // 4️⃣ Fill in password
  await page.fill('#password', 'alphaocto12');

  // 5️⃣ Click login button
  await page.click('//button[@type="submit"]');

  // 6️⃣ Wait for navigation / dashboard to load
  await page.waitForNavigation();

  // 7️⃣ Optional: Verify login successful
  await expect(page.locator('text=Dashboard')).toBeVisible();

  console.log('Login successful ✅');

  // Close browser
  await browser.close();
});

