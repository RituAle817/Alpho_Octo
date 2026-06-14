const { test, expect } = require('@playwright/test');
const { login } = require('../../util/loginHelper.js');

test('Login and Assign Task with two users', async ({ page }) => {
  // 1️⃣ Go to login page
   await login(page);
 // await page.goto('https://app.alphaocto.com/login');

  // 2️⃣ Login
  //await page.fill('#email', 'qa.ultrabyte@gmail.com');
  //await page.fill('#password', 'alphaocto12');
  //await page.click('button[type="submit"]');
  
  // 3️⃣ Verify dashboard
  await expect(page.getByText('Dashboard')).toBeVisible();
  console.log('Login successful ✅');

  // 4️⃣ Navigate to Tasks Management
  await page.getByRole('link', { name: 'Tasks Management' }).click();
  await page.waitForLoadState('networkidle');

  // 5️⃣ Click Add Task
  await page.getByRole('button', { name: 'Add Task' }).click();
  await expect(page.locator('#title')).toBeVisible();

  // 6️⃣ Enter task details
  await page.fill('#title', 'Two user Selected for task12');
  await page.fill('#description', 'Test Description for automation');

  // 7️⃣ Select two users from dropdown
  await page.click('.ant-select-selection-overflow');
  await page.waitForSelector('.ant-select-item-option-content');
  
  await page.locator('.ant-select-item-option-content').nth(0).click();
  await page.locator('.ant-select-item-option-content').nth(1).click();
  await page.click('.ant-select-selection-overflow');

  // 6️⃣ Set priority
  await page.locator("div[name='users.0.priority']").getByText('Low').click();
  await page.locator("div[name='users.1.priority']").getByText('Low').click();

 // 7️⃣ Set due date (User 1)
  await page.locator('#users\\.0\\.due_date').click();
  await page.waitForSelector('.ant-picker-dropdown', { state: 'visible' });
await page.locator('.ant-picker-now-btn').last().click();

  // 8️⃣ Set due date (User 2)
  await page.locator('#users\\.1\\.due_date').click();
  await page.waitForSelector('.ant-picker-dropdown', { state: 'visible' });
await page.locator('.ant-picker-now-btn').last().click();

  // 1️⃣1️⃣ Submit task
await page.locator("//span[normalize-space()='Submit']").click();
  await page.waitForLoadState('networkidle');

  console.log('✅ Task created successfully');
});
