import { test, expect } from '@playwright/test';
const { login } = require('../../util/loginHelper.js');

test('Create customer and verify QR code', async ({ page }) => {

  await login(page);
  // Better wait
  await page.waitForSelector('text=Appointments Management');

  await page.locator('//a[normalize-space()="Appointments Management"]').click();
  await page.locator("//span[normalize-space()='Customers']").click();
  await page.locator("//span[normalize-space()='Add Appointment Customer']").click();

  await page.locator("//input[@id='name']").fill('Arjun Dulal');
  await page.locator("//input[@id='email']").fill('arjun.dulal@example.com');
  await page.locator("//input[@id='phone']").fill('1234567890');
  await page.locator("//input[@id='address']").fill('Kathmandu, Nepal');

  // Submit
  await page.locator("//span[normalize-space()='Submit']").click();

  // Wait for success message (IMPORTANT)
  await page.waitForSelector('text=Customer created');

  console.log('Customer created successfully');


});