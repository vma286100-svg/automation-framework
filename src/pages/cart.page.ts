import type { Locator, Page } from '@playwright/test';
import { OrderTable } from '@src/components/order-table.component';

export class CartPage {
  readonly orderTable: OrderTable;
  readonly breadcrumb: Locator;
  private readonly checkout: Locator;

  constructor(page: Page) {
    this.orderTable = new OrderTable(page);
    this.breadcrumb = page.getByText('Shopping Cart');
    this.checkout = page.getByText('Proceed To Checkout');
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkout.click();
  }
}
