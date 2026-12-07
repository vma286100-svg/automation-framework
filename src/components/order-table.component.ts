import { expect, type Locator, type Page } from '@playwright/test';
import type { OrderLine } from '@src/models/order.model';

const rupees = (amount: number) => `Rs. ${amount}`;

export class OrderTable {
  readonly grandTotal: Locator;
  private readonly productRows: Locator;

  constructor(private readonly page: Page) {
    const rows = page.locator('#cart_info').getByRole('table').getByRole('row');
    this.productRows = rows.filter({
      has: page.locator('.cart_description'),
    });
    this.grandTotal = rows
      .filter({ has: page.getByText('Total Amount') })
      .locator('.cart_total_price');
  }

  async expectItems(items: readonly OrderLine[]): Promise<void> {
    await expect(this.productRows).toHaveCount(items.length);
    for (const item of items) {
      const name = this.page.getByRole('link', {
        name: item.name,
        exact: true,
      });
      const row = this.productRows.filter({ has: name });
      await expect(row).toBeVisible();
      await expect(row.locator('.cart_price')).toHaveText(
        rupees(item.unitPrice),
      );
      await expect(row.locator('.cart_quantity')).toHaveText(
        String(item.quantity),
      );
      await expect(row.locator('.cart_total')).toHaveText(
        rupees(item.unitPrice * item.quantity),
      );
    }
  }
}
