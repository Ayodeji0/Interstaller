import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeHeading: Locator;
  readonly acceptCookieButton: Locator;
  readonly cookieConsentHeading: Locator;
  readonly userMenuLink: Locator;
  readonly userName: Locator;
  readonly userEmail: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeHeading = page.getByRole('heading', { name: 'Welcome to PAPSS African Currency Marketplace Sandbox V3' });
    this.acceptCookieButton = page.getByRole('button', { name: 'Accept' });
    this.cookieConsentHeading = page.getByRole('heading', { name: 'Cookie Consent Required' });
    this.userMenuLink = page.getByRole('link', { name: 'Open user menu' });
    this.userName = this.userMenuLink.getByText('Ayodeji Adebayo');
    this.userEmail = this.userMenuLink.getByText('ayodeji@interstellar.cm');
  }

  async acceptCookies() {
    await this.acceptCookieButton.click();
  }

  async verifyDashboardLoaded() {
    await expect(this.welcomeHeading).toBeVisible({ timeout: 10000 });
  }

  async verifyCookieDialogDismissed() {
    await expect(this.cookieConsentHeading).not.toBeVisible();
  }

  async verifyUserLoggedIn(name: string, email: string) {
    await expect(this.userName).toBeVisible();
    await expect(this.userEmail).toBeVisible();
  }
}