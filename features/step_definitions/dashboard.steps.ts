import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { DashboardPage } from '../../pages/DashboardPage';

let dashboardPage: DashboardPage;

Given('I am on the dashboard page', async function () {
  dashboardPage = new DashboardPage(this.page);
  await this.page.waitForURL('**/dashboard');
});

When('I accept the cookie consent', async function () {
  await dashboardPage.acceptCookies();
});

Then('the dashboard should be loaded successfully', async function () {
  await dashboardPage.verifyDashboardLoaded();
});

Then('the cookie dialog should be dismissed', async function () {
  await dashboardPage.verifyCookieDialogDismissed();
});

When('I navigate to the organisations page', async function () {
  await this.page.getByRole('link', { name: 'Organisations 3' }).click();
  await this.page.waitForURL('**/organisations');
});

Then('I should see the organisations page heading', async function () {
  await expect(this.page.getByRole('heading', { name: 'Organisations' })).toBeVisible({ timeout: 10000 });
});

Then('I should see the organisations table', async function () {
  await expect(this.page.getByRole('table')).toBeVisible({ timeout: 10000 });
});