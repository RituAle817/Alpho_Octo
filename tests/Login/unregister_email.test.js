const { test, expect } = require('@playwright/test');

test('Unregistered email validation', async ({ page }) => {

  // Open login page
  await page.goto('https://app.alphaocto.com/login');

  // Enter unregistered email
  await page.fill('#email', 'qa.ultrabyvvte@gmail.com');

  // Enter password
  await page.fill('#password', 'alphaocto12');

  // Click Submit
  await page.click('button[type="submit"]');

  // Capture validation message
  const errorMessage = page.locator('text=Email does not exist');

  // Wait for error to appear
  await expect(errorMessage).toBeVisible();

  // Print the error text
  const messageText = await errorMessage.textContent();
  console.log('Captured Error:', messageText);

});