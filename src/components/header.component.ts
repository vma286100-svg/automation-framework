import { expect, type Locator, type Page } from '@playwright/test';

export class Header {
  private readonly signupLink: Locator;
  private readonly productsLink: Locator;
  private readonly cartLink: Locator;
  private readonly deleteLink: Locator;
  readonly loggedInStatus: Locator;

  constructor(page: Page) {
    const root = page.getByRole('banner');
    this.signupLink = root.getByRole('link', { name: 'Signup / Login' });
    this.productsLink = root.getByRole('link', { name: 'Products' });
    this.cartLink = root.getByRole('link', { name: 'Cart' });
    this.deleteLink = root.getByRole('link', { name: 'Delete Account' });
    this.loggedInStatus = root
      .getByRole('listitem')
      .filter({ hasText: 'Logged in as' });
  }

  async openLogin(): Promise<void> {
    await this.signupLink.click();
  }

  async openProducts(): Promise<void> {
    await this.productsLink.click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteLink.click();
  }

  async expectLoggedInAs(username: string): Promise<void> {
    await expect(this.loggedInStatus).toHaveText(`Logged in as ${username}`);
  }
}
