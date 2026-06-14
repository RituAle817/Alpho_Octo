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
  await page.click("//span[normalize-space()='fef']");

  await page.click("//*[name()='path' and contains(@d,'M163.8 0L2')]")

  await page.click("//span[normalize-space()='Yes']")
  console.log('Deleted the lead successfully');
});