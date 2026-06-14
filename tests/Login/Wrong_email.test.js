//Invlid email address
const { test, expect, chromium } = require('@playwright/test');

test('Login with wrong email and capture validation message', async () => {

  // Launch Chrome explicitly
  const browser = await chromium.launch({
    channel: 'chrome',
    headless: false
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // 1️⃣ Go to login page
  await page.goto('https://app.alphaocto.com/login');

  // 2️⃣ Wait for page to load
  await page.waitForLoadState('load');

  // 3️⃣ Fill invalid email
  await page.fill('#email', 'wrongemail');

  // 4️⃣ Fill password
  await page.fill('#password', 'alphaocto12');

  // 5️⃣ Click login button
  await page.click('//button[@type="submit"]');

  // 6️⃣ Capture HTML5 email validation message
  const validationMessage = await page.locator('#email')
    .evaluate(el => el.validationMessage);

  console.log('Validation Message:', validationMessage);

  // 7️⃣ Verify validation message is displayed
  await expect(validationMessage).not.toBe('');

  // Close browser
  await browser.close();
});