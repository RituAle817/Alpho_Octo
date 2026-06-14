import { test, expect } from '@playwright/test';
const { login } = require('../../util/loginHelper.js');

test('test', async ({ page }) => {

   await login(page);
   //await page.waitForTimeout(3000);

     await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();

  await page.getByRole('link', { name: 'Appointments Management' }).click();
   //await page.locator('//a[normalize-space()="Appointments Management"]').click();

   await page.locator('//button[@class="ant-btn css-1bvtqw5 ant-btn-primary ant-btn-color-primary ant-btn-variant-solid w-full sm:w-auto"]').click();
 await page.locator('//input[@id="name"]').fill('QA Service');

await page.locator('//input[@id="timezone"]').click();
//Once we click the timezone dropdown, we need to wait for the options to be visible before clicking on the desired option. This ensures that the test does not fail due to timing issues where the options are not yet rendered in the DOM. 
const searchBox = page.locator('//input[@placeholder="Search..."]');
await searchBox.waitFor({ state: 'visible' });
await searchBox.fill('Africa');
await page.locator('//div[@class="ant-select-item-option-content"][normalize-space()="Africa/Abidjan"]').click();

 await page.locator('//textarea[@id="description"]').fill('service seo');
  await page.locator('//span[normalize-space()="Submit"]').click();
  console.log('Service created successfully');
  // ✅ Verify QR
  const qrElement = page.locator('#qr-code'); // update if needed

  await expect(qrElement).toBeVisible();

  const qrSrc = await qrElement.getAttribute('src');
  expect(qrSrc).not.toBeNull();
});