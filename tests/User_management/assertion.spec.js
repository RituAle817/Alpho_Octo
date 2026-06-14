import { test, expect } from '@playwright/test';
const { login } = require('../../util/loginHelper.js');

test('dashboard page should load', async ({ page }) => {
  // Step 1: Go to login or landing page
  await login(page);
  await page.waitForURL('https://app.alphaocto.com/dashboard');

  // Step 4: Assertion
  await expect(page).toHaveURL('https://app.alphaocto.com/dashboard');
});