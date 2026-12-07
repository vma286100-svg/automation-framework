import type { Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly searchResults: Locator;
  readonly allProducts: Locator;
  private readonly searchInput: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.searchResults = page.getByRole('heading', {
      name: 'Searched Products',
    });
    this.allProducts = page.getByRole('heading', {
      name: 'All Products',
    });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
  }

  async searchProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }
}
