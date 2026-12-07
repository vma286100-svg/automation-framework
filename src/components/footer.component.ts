import { expect, type Locator, type Page } from '@playwright/test';

export class Footer {
  private readonly root: Locator;
  private readonly subscription: Locator;
  private readonly subscriptionEmail: Locator;
  private readonly subscriptionDescription: Locator;

  constructor(private readonly page: Page) {
    this.root = page.getByRole('contentinfo');
    this.subscription = this.root.getByRole('heading', {
      name: 'Subscription',
    });
    this.subscriptionEmail = this.root.getByRole('textbox', {
      name: 'Your email address',
    });
    this.subscriptionDescription = this.root.getByText(
      'Get the most recent updates from our site',
    );
  }

  async scrollIntoView(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.root.evaluate((footer) =>
      footer.scrollIntoView({ block: 'end' }),
    );
  }

  async expectSubscriptionInViewport(): Promise<void> {
    await expect(this.subscription).toBeInViewport();
    await expect(this.subscriptionEmail).toBeInViewport();
    await expect(this.subscriptionDescription).toBeInViewport();
  }
}
