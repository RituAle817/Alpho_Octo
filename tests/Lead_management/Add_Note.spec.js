const { test, expect } = require('@playwright/test');
const { login } = require('../../util/loginHelper.js');

test('Adding a new lead', async ({ page }) => {

   await login(page);
await page.waitForTimeout(3000);
   // Scroll down once
  await page.mouse.wheel(0, 200);

  // Click Leads Management
  await page.click("//a[normalize-space()='Leads Management']");

  // Click Test Lead
  await page.click("//span[normalize-space()='Testing this lead']");
await page.waitForTimeout(3000);
   await page.click("//span[normalize-space()='Add Note']");
    await page.fill('//textarea[@id="note"]', 'this is notes');

     await page.locator('//span[normalize-space()="Submit"]').click();




});