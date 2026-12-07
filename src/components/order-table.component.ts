import { expect, type Locator, type Page } from '@playwright/test';
import type { OrderLine } from '@src/models/order.model';

const rupees = (amount: number): string => `Rs. ${amount}`;

export class OrderTable {
  private readonly productRows: Locator;
  private readonly grandTotal: Locator;

  constructor(private readonly page: Page) {
    const rows = page.locator('#cart_info').getByRole('row');

    this.productRows = rows.filter({
      has: page.locator('.cart_description'),
    });

    this.grandTotal = rows
      .filter({
        has: page.getByText('Total Amount', { exact: true }),
      })
      .locator('.cart_total_price');
  }

  async expectItems(items: readonly OrderLine[]): Promise<void> {
    await expect(this.productRows, 'Product count').toHaveCount(items.length);

    for (const item of items) {
      await this.expectItem(item);
    }
  }

  async expectGrandTotal(items: readonly OrderLine[]): Promise<void> {
    const total = items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    await expect(this.grandTotal, 'Order grand total').toHaveText(
      rupees(total),
    );
  }

  private async expectItem(item: OrderLine): Promise<void> {
    const productLink = this.page.getByRole('link', {
      name: item.name,
      exact: true,
    });

    const row = this.productRows.filter({ has: productLink });

    await expect(row, `Product: ${item.name}`).toBeVisible();

    await expect(
      row.locator('.cart_price'),
      `${item.name} unit price`,
    ).toHaveText(rupees(item.unitPrice));

    await expect(
      row.locator('.cart_quantity'),
      `${item.name} quantity`,
    ).toHaveText(String(item.quantity));

    await expect(row.locator('.cart_total'), `${item.name} total`).toHaveText(
      rupees(item.unitPrice * item.quantity),
    );
  }
}
