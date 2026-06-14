const { test, expect } = require('@playwright/test');
const { login } = require('../../util/loginHelper.js');
const path = require('path');

test('Adding a new lead', async ({ page }) => {

   await login(page);
await page.waitForTimeout(3000);
   // Scroll down once
  await page.mouse.wheel(0, 200);

  // Click Leads Management
  await page.click("//a[normalize-space()='Leads Management']");

  // Click Test Lead
  await page.click("//span[normalize-space()='Testing this lead']");
await page.waitForTimeout(5000);
    await page.click("#rc-tabs-1-tab-2");
   await page.click("//span[normalize-space()='Add']");

   await page.click("//input[@id='collection']");
   await page.fill("//input[@id='collection']", 'Auto file');

await page.click("//span[contains(text(),'Select Files')]");

const filePath = path.join('C:', 'Users', 'Ultrabyte Dell', 'Pictures', 'Alpha Octo', 'A_Cus.png');  // Replace 'your-filename.ext'
  await page.locator("#collection").setInputFiles(filePath);
await page.waitForTimeout(5000);
await expect(page.locator("#collection")).toHaveValue(/./);

await page.click("//span[normalize-space()='Submit']")
});