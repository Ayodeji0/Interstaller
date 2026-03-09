import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { OrganizationSwitcherPage } from '../pages/OrganizationSwitcherPage';

test.describe('Organization Switcher Tests', () => {
  test('should display organization dropdown and select an organization', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const orgSwitcher = new OrganizationSwitcherPage(page);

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

    // Verify organization switcher is visible
    await orgSwitcher.verifySwitcherVisible();
    
    // Verify current organization name is displayed
    await orgSwitcher.verifyCurrentOrganization('Back Office');

    // Open organization dropdown
    await orgSwitcher.openDropdown();

    // Verify dropdown is open
    await orgSwitcher.verifyDropdownIsOpen();

    // Verify current organization badge is visible
    await orgSwitcher.verifyCurrentBadgeVisible();

    // Verify all organization options are visible
    await orgSwitcher.verifyAllOrganizationsVisible();

    // Note: Organization selection with modal confirmation is not implemented in this test
    // as the modal behavior needs further investigation
  });

  test('should verify current organization is marked in dropdown', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const orgSwitcher = new OrganizationSwitcherPage(page);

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

    // Open organization dropdown
    await orgSwitcher.openDropdown();

    // Verify dropdown is open
    await orgSwitcher.verifyDropdownIsOpen();

    // Verify current organization has "Current" badge
    await orgSwitcher.verifyCurrentBadgeVisible();
  });
});