import type { Locator, Page } from '@playwright/test';

export class ProductCards {
  readonly cards: Locator;
  private readonly details: Locator;

  constructor(page: Page) {
    this.cards = page.locator('.features_items .product-image-wrapper');
    this.details = page.locator('.productinfo');
  }

  named(name: string): Locator {
    return this.cards.filter({
      has: this.details.getByText(name, { exact: true }),
    });
  }

  async addProductToCart(name: string): Promise<void> {
    const card = this.named(name);
    await card.hover();
    await card.locator('.product-overlay').getByText('Add to cart').click();
  }
}
