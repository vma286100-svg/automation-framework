import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly activePromotion: Locator;
  readonly scrollUpArrow: Locator;
  private readonly featuredHeading: Locator;

  constructor(private readonly page: Page) {
    this.activePromotion = page.getByRole('heading', {
      name: 'Full-Fledged practice website for Automation Engineers',
    });
    this.scrollUpArrow = page.locator('#scrollUp');
    this.featuredHeading = page.getByRole('heading', {
      name: 'Features Items',
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/', {
      waitUntil: 'domcontentloaded',
    });
    await this.expectLoaded();
  }

  async expectLoaded(): Promise<void> {
    await expect(this.featuredHeading).toBeVisible();
  }

  async scrollPosition(): Promise<number> {
    return this.page.evaluate(() => window.scrollY);
  }

  async clickScrollUpArrow(): Promise<void> {
    await this.scrollUpArrow.click();
  }
}
