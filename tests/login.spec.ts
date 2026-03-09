import { test, expect } from '@playwright/test';

test.describe('PAPSS Marketplace Login', () => {
  test('should successfully login with valid credentials', async ({ page }) => {
    // Navigate to the application
    await page.goto('/#/dashboard');

    // Fill in username from environment variables
    const email = process.env.TEST_USER_EMAIL || 'ayodeji@interstellar.cm';
    await page.getByLabel('Username or email').fill(email);

    // Fill in password from environment variables
    const password = process.env.TEST_USER_PASSWORD || 'Love001@';
    await page.getByRole('textbox', { name: 'Password' }).fill(password);

    // Click Sign In button
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Wait for navigation to dashboard
    await page.waitForURL('**/dashboard');

    // Wait for page to load completely
    await page.waitForLoadState('networkidle');

    // Accept cookie consent first (it appears immediately)
    await page.getByRole('button', { name: 'Accept' }).click();

    // Verify dashboard loaded by checking for welcome heading
    await expect(page.getByRole('heading', { name: 'Welcome to PAPSS African Currency Marketplace Sandbox V3' })).toBeVisible({ timeout: 10000 });

    // Verify cookie dialog is dismissed
    await expect(page.getByRole('heading', { name: 'Cookie Consent Required' })).not.toBeVisible();

  });
});