const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/login.html');
  await page.evaluate(() => {
    sessionStorage.clear();
    localStorage.removeItem('qa_demo_tasks');
  });
});

test('login success', async ({ page }) => {
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('password123');
  await page.locator('#login-form').locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/index\.html/);
  await expect(page.getByRole('heading', { name: 'Task Management' })).toBeVisible();
});

test('login failed', async ({ page }) => {
  await page.locator('#username').fill('guest');
  await page.locator('#password').fill('wrong');
  await page.locator('#login-form').locator('button[type="submit"]').click();
  await expect(page.locator('#login-message')).toContainText('Invalid username or password');
  await expect(page).toHaveURL(/login\.html/);
});

test('required field validation', async ({ page }) => {
  await page.locator('#login-form').locator('button[type="submit"]').click();
  await expect(page.locator('#login-message')).toContainText(
    'Username and password are required',
  );
});
