const { expect } = require('@playwright/test');

async function login(page, email = 'qa.ultrabyte@gmail.com', password = 'alphaocto12') {
  console.log('Logging in...');
  
  await page.goto('https://app.alphaocto.com/login');
  await page.fill('#email', email);
  await page.fill('#password', password);
  await page.click('button[type="submit"]');  // Better selector
  
  await expect(page.getByText('Dashboard')).toBeVisible();
  console.log('Login successful!');
}

module.exports = { login };