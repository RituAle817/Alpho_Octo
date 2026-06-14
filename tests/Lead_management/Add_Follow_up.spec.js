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

  await page.click("//div[@id='rc-tabs-1-tab-1']");
await page.waitForTimeout(3000);
   await page.click("//button[@class='ant-btn css-1bvtqw5 ant-btn-primary ant-btn-color-primary ant-btn-variant-solid ant-btn-sm']");

   await page.click("//input[@id='scheduled_date']");

   await page.click("//a[@class='ant-picker-now-btn']");

   // Select Priority Low
await page.click('//input[@id="priority"]');
await page.click('//span[@title="Low"]');
await page.click('//span[@title="Low"]');
await page.click("//textarea[@id='notes']");
await page.fill("//textarea[@id='notes']", 'this is follow up notes');

await page.click("//span[normalize-space()='Submit']");


});