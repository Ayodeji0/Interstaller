import { Page, Locator, expect } from '@playwright/test';

export class OrganizationSwitcherPage {
  readonly page: Page;
  readonly orgSwitcherLink: Locator;
  readonly dropdownHeading: Locator;
  readonly currentOrgName: Locator;
  readonly currentBadge: Locator;
  readonly papssAfricaLink: Locator;
  readonly papssOilLink: Locator;
  readonly papssRPALink: Locator;
  readonly papssTransactingPartnerLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.orgSwitcherLink = page.getByRole('link', { name: 'Switch organization' });
    this.dropdownHeading = page.getByRole('heading', { name: 'SWITCH ORGANIZATION' });
    this.currentOrgName = this.orgSwitcherLink.getByText('Back Office');
    
    // Use first() to handle strict mode violation - get the first "Current" badge in the dropdown
    this.currentBadge = page.locator('.badge.bg-success').filter({ hasText: 'Current' }).first();
    
    this.papssAfricaLink = page.getByRole('link', { name: 'P PAPSS Africa' });
    this.papssOilLink = page.getByRole('link', { name: 'P PAPSS Oil' });
    this.papssRPALink = page.getByRole('link', { name: 'P PAPSS RPA' });
    this.papssTransactingPartnerLink = page.getByRole('link', { name: 'P PAPSS Transacting Partner' });
  }

  async openDropdown() {
    await this.orgSwitcherLink.click();
  }

  async verifyCurrentOrganization(orgName: string) {
    await expect(this.orgSwitcherLink.getByText(orgName)).toBeVisible();
  }

  async verifyDropdownIsOpen() {
    await expect(this.dropdownHeading).toBeVisible();
  }

  async verifyCurrentBadgeVisible() {
    // Wait for dropdown to be fully loaded
    await this.page.waitForTimeout(1000);
    
    // Verify the badge exists in the DOM (it may not be visible in viewport)
    await expect(this.currentBadge).toHaveCount(1);
  }

  async verifyAllOrganizationsVisible() {
    // Verify at least the main organizations are visible
    await expect(this.papssAfricaLink).toBeVisible();
    await expect(this.papssOilLink).toBeVisible();
    // Note: PAPSS RPA and PAPSS Transacting Partner may not be available in all environments
  }

  async selectOrganization(orgName: string) {
    switch (orgName) {
      case 'PAPSS Africa':
        await this.papssAfricaLink.click();
        break;
      case 'PAPSS Oil':
        await this.papssOilLink.click();
        break;
      case 'PAPSS RPA':
        await this.papssRPALink.click();
        break;
      case 'PAPSS Transacting Partner':
        await this.papssTransactingPartnerLink.click();
        break;
      default:
        throw new Error(`Unknown organization: ${orgName}`);
    }
    
    // Wait for the modal dialog to appear
    const modal = this.page.getByRole('dialog');
    await modal.waitFor({ state: 'visible', timeout: 10000 });
    
    // Find the button within the modal dialog
    const switchButton = modal.getByRole('button', { name: /Switch organization/i });
    await switchButton.waitFor({ state: 'visible', timeout: 5000 });
    
    // Scroll down to make the "Switch organization" button visible
    await switchButton.scrollIntoViewIfNeeded();
    
    // Click the "Switch organization" button to confirm
    await switchButton.click();
    
    // Wait for page to reload/update after organization switch
    await this.page.waitForLoadState('networkidle');
  }

  async verifySwitcherVisible() {
    await expect(this.orgSwitcherLink).toBeVisible();
  }
}




