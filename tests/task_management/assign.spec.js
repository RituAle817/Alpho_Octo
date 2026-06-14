const { test, expect } = require('@playwright/test');
const { login } = require('../../util/loginHelper.js');

test('Login and Assign Task', async ({ page }) => {

   await login(page);

 /* // 1️⃣ Go to login page
  await page.goto('https://app.alphaocto.com/login');

  // 2️⃣ Login
  await page.fill('#email', 'qa.ultrabyte@gmail.com');
  await page.fill('#password', 'alphaocto12');
  await page.click('//button[@type="submit"]');
  */

  // 3️⃣ Verify dashboard
  await expect(page.getByText('Dashboard')).toBeVisible();
  console.log('Login successful ✅');

// Click Tasks Management
await page.click('//a[normalize-space()="Tasks Management"]');
await page.waitForLoadState('networkidle');

// Click Add Task
await page.click('//span[normalize-space()="Add Task"]');
await page.waitForSelector('#title');

// Enter Title
await page.fill('#title', 'Test Task 199');

// Enter Description
await page.fill('#description', 'Test Description for automation');

// Select User (first dropdown option)
await page.click('.ant-select-selection-overflow');
await page.waitForSelector('.ant-select-item-option-content');
await page.click('.ant-select-item-option-content >> nth=0'); // First option

// Click same user field to save selection (if needed)
await page.click('.ant-select-selection-overflow');

// Select Priority Low
await page.click('//span[@title="Low"]');


// Click Due Date field
await page.click('#users\\.0\\.due_date');

// Select today from picker
await page.click('.ant-picker-now-btn');

// Submit
await page.locator("//span[normalize-space()='Submit']").click();

await page.waitForLoadState('networkidle');
// Select Due Date (future date)
// Fill the date
/*await page.fill('#users\\.0\\.due_date', '2026-04-01');

// Confirm date
await page.keyboard.press('Enter');

// Submit
await page.click('button.ant-btn-primary.lg\\:w-\\[48\\.5\\%\\]');
await page.keyboard.press('Enter');
await page.waitForLoadState('networkidle');
*/

console.log('✅ Task created successfully');
});