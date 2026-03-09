import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

test.describe('PAPSS Marketplace E2E Dashboard Tests', () => {
  test('should successfully login and navigate to organisations page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    // Navigate to the application
    await loginPage.goto();

    // Login with valid credentials from environment variables
    const email = process.env.TEST_USER_EMAIL || 'ayodeji@interstellar.cm';
    const password = process.env.TEST_USER_PASSWORD || 'Love001@';
    await loginPage.login(email, password);

    // Wait for navigation to dashboard
    await loginPage.waitForNavigation();

    // Accept cookie consent
    await dashboardPage.acceptCookies();

    // Verify dashboard loaded successfully
    await dashboardPage.verifyDashboardLoaded();

    // Verify cookie dialog is dismissed
    await dashboardPage.verifyCookieDialogDismissed();

    // Navigate to Organisations page
    await page.getByRole('link', { name: 'Organisations 3' }).click();

    // Wait for navigation to complete
    await page.waitForURL('**/organisations');

    // Verify we're on the organisations page
    await expect(page.getByRole('heading', { name: 'Organisations' })).toBeVisible({ timeout: 10000 });

    // Verify organisations table is visible
    await expect(page.getByRole('table')).toBeVisible({ timeout: 10000 });
  });
});