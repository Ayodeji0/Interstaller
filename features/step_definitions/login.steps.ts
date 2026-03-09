import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';

setDefaultTimeout(60000);

Given('I am on the PAPSS Marketplace login page', async function () {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

When('I enter username {string}', async function (username: string) {
  await this.loginPage.usernameInput.fill(username);
});

When('I enter password {string}', async function (password: string) {
  await this.loginPage.passwordInput.fill(password);
});

When('I click the Sign In button', async function () {
  await this.loginPage.signInButton.click();
});

Then('I should be redirected to the dashboard', async function () {
  await this.loginPage.waitForNavigation();
  this.dashboardPage = new DashboardPage(this.page);
});

Then('I should see the cookie consent dialog', async function () {
  await expect(this.dashboardPage.cookieConsentHeading).toBeVisible();
});

When('I accept the cookies', async function () {
  await this.dashboardPage.acceptCookies();
});

Then('the cookie consent dialog should be dismissed', async function () {
  await this.dashboardPage.verifyCookieDialogDismissed();
});

Then('I should see my name {string} in the user menu', async function (name: string) {
  await expect(this.dashboardPage.userName).toBeVisible();
  await expect(this.dashboardPage.userName).toHaveText(name);
});

Then('I should see my email {string} in the user menu', async function (email: string) {
  await expect(this.dashboardPage.userEmail).toBeVisible();
  await expect(this.dashboardPage.userEmail).toHaveText(email);
});