import type { Locator, Page } from '@playwright/test';

export class AccountStatusPage {
  readonly created: Locator;
  readonly deleted: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.created = page.getByRole('heading', { name: 'Account Created!' });
    this.deleted = page.getByRole('heading', { name: 'Account Deleted!' });
    this.continueLink = page.getByRole('link', { name: 'Continue' });
  }

  async continueToHome(): Promise<void> {
    await this.continueLink.click();
  }
}
