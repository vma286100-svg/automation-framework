import type { Locator, Page } from '@playwright/test';

export class CartModal {
  readonly confirmation: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    const root = page.locator('.modal-confirm');
    this.confirmation = root.getByText('Your product has been added to cart.');
    this.continueButton = root.getByRole('button', {
      name: 'Continue Shopping',
    });
  }

  async continueShopping(): Promise<void> {
    await this.continueButton.click();
  }
}
