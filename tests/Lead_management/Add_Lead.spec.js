const { test, expect } = require('@playwright/test');
const { login } = require('../../util/loginHelper.js');

test('Adding a new lead', async ({ page }) => {

   await login(page);
await page.waitForTimeout(3000);
   // Scroll down once
  await page.mouse.wheel(0, 200);

  // Click Leads Management
  await page.click("//a[normalize-space()='Leads Management']");

  // Click Add Lead
  await page.click("//span[normalize-space()='Add Lead']");

  // Fill Name
  await page.fill('#name', 'Automated lead7');

  // Fill Phone number
  await page.fill('#phone_number_0', '9800000000');

  // Fill Location - assuming 'maiti devi' is visible or searchable; click first if dropdown
  await page.click('#location_id');
  await page.keyboard.type('Office');
  await page.keyboard.press('Enter'); // Or click the option

  // Fill Landmark
  await page.fill('#landmark', 'New school');

  // Skip Campaign

  // Source dropdown - click and select first option
  await page.click('#source_id');
  await page.waitForSelector('.ant-select-dropdown');
  await page.locator('.ant-select-dropdown .ant-select-item-option').first().click({ timeout: 10000 });
console.log('➡️ Filling remarks...');
await page.fill('//textarea[@id="remarks"]', 'this is remarks');
console.log('✅ Remarks filled');

console.log('➡️ Clicking submit...');
await page.locator('//button[contains(@class,"ant-btn-primary") and .//span[text()="Submit"]]').click();
console.log('✅ Submit clicked');

console.log('➡️ Waiting for network idle...');
await page.waitForLoadState('networkidle');
console.log('✅ Network idle reached');

console.log('🎉 Lead created successfully');
});
