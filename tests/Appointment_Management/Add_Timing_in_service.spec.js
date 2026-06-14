import { test, expect } from '@playwright/test';
const { login } = require('../../util/loginHelper.js');

test('test', async ({ page }) => {

   await login(page);
   await page.waitForTimeout(3000);
   await page.locator('//a[normalize-space()="Appointments Management"]').click();
//Select service
   await page.locator("//span[normalize-space()='SEO']").click();
   //Select timing
   await page.locator("//div[@id='rc-tabs-7-tab-3']").click();
//Select add timing
   await page.locator("//div[@id='rc-tabs-9-tab-0']").click();

await page.locator("//td[@title='2026-03-31']//div[@class='ant-picker-cell-inner ant-picker-calendar-date flex flex-col items-center justify-center p-1 rounded-lg']//div[@class='ant-picker-calendar-date-content flex items-center justify-end gap-1 text-[11px] font-medium leading-tight max-h-[30px]']");


await page.locator("//span[normalize-space()='Update Date/Time']").click();

await page.locator("//button[@class='ant-btn css-1gfxghs ant-btn-dashed ant-btn-color-default ant-btn-variant-dashed w-full h-[35px]']").click();

await page.locator("//input[@id='slots_0_start_time']").fill('09:00');


await page.locator("//div[normalize-space()='01']").click();


});