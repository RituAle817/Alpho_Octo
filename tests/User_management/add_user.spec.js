const { test, expect } = require('@playwright/test');
const { login } = require('../../util/loginHelper');

test('Login and Add User in AlphaOcto', async ({ page }) => 
  {
  // Login first
  await login(page);
  // Navigate to Users Management
  await page.locator('a:text("Users Management")').click();

  // Click Add User
  await page.locator('span:text("Add User")').click();
  // Wait for form
  await page.locator('input#manager_id').waitFor()
  await page.locator('input#name').fill('Test User');
const email = `testuser${Date.now()}@gmail.com`;
  await page.locator('input#email').fill(email);
  await page.locator('input#password').fill('Test@123');
  await page.locator('input#password_confirmation').fill('Test@123');

  // Submit form
  await page.locator('span:text("Submit")').click();

  // Verify success
  await expect(page.locator('text=User created successfully')).toBeVisible();
});