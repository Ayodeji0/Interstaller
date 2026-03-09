import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { OrganizationSwitcherPage } from '../../pages/OrganizationSwitcherPage';

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let orgSwitcher: OrganizationSwitcherPage;

Given('I am logged into the PAPSS dashboard', async function () {
  loginPage = new LoginPage(this.page);
  dashboardPage = new DashboardPage(this.page);
  orgSwitcher = new OrganizationSwitcherPage(this.page);

  await loginPage.goto();

  const email = process.env.TEST_USER_EMAIL || 'ayodeji@interstellar.cm';
  const password = process.env.TEST_USER_PASSWORD || 'Love001@';

  await loginPage.login(email, password);
  await loginPage.waitForNavigation();

  await dashboardPage.acceptCookies();
  await dashboardPage.verifyDashboardLoaded();
});

Then('the organization switcher should be visible', async function () {
  await orgSwitcher.verifySwitcherVisible();
});

Then('the current organization should be {string}', async function (orgName: string) {
  await orgSwitcher.verifyCurrentOrganization(orgName);
});

When('I open the organization dropdown', async function () {
  await orgSwitcher.openDropdown();
});

Then('the organization dropdown should be displayed', async function () {
  await orgSwitcher.verifyDropdownIsOpen();
});

Then('the current organization should have a Current badge', async function () {
  await orgSwitcher.verifyCurrentBadgeVisible();
});

Then('all available organizations should be visible', async function () {
  await orgSwitcher.verifyAllOrganizationsVisible();
});

When('I select {string} organization', async function (orgName: string) {
  await orgSwitcher.selectOrganization(orgName);
});