const { test, expect } = require('@playwright/test');

async function loginAsAdmin(page) {
  await page.goto('/login.html');
  await page.evaluate(() => {
    sessionStorage.clear();
    localStorage.removeItem('qa_demo_tasks');
  });
  await page.locator('#username').fill('admin');
  await page.locator('#password').fill('password123');
  await page.locator('#login-form').locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/index\.html/);
}

test.beforeEach(async ({ page }) => {
  await loginAsAdmin(page);
});

test('add task', async ({ page }) => {
  await page.locator('#task-name').fill('Buy milk');
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.getByText('Buy milk', { exact: true })).toBeVisible();
});

test('complete task', async ({ page }) => {
  await page.locator('#task-name').fill('Review PR');
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('checkbox', { name: 'Mark completed' }).check();
  await expect(page.locator('.task-item.completed')).toContainText('Review PR');
});

test('delete task', async ({ page }) => {
  await page.locator('#task-name').fill('Temp task');
  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByText('Temp task', { exact: true })).not.toBeVisible();
});

test('required field validation for empty task', async ({ page }) => {
  await page.getByRole('button', { name: 'Add' }).click();
  await expect(page.locator('#task-message')).toContainText('Task name is required');
});
