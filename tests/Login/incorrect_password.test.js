const { test, expect, chromium } = require('@playwright/test');

test('Login with invalid password', async () => {

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: false
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // Go to login page
  await page.goto('https://app.alphaocto.com/login');

  // Enter valid email
  await page.fill('#email', 'qa.ultrabyte@gmail.com');

  // Enter wrong password
  await page.fill('#password', 'wrongpassword123');

  // Click login
  await page.click('//button[@type="submit"]');

  // Wait a moment for response
  await page.waitForTimeout(2000);

  // Check if still on login page
  const currentURL = page.url();

  if (currentURL.includes('login')) {
    console.log(' Login failed as expected (invalid password)');
  }

  // Try capturing any error message on page
  const errorText = await page.locator('body').innerText();
  console.log('Captured Message:', errorText);

  await browser.close();

});