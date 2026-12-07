import { expect, type Locator, type Page } from '@playwright/test';
import { OrderTable } from '@src/components/order-table.component';
import type { User } from '@src/models/user.model';

export class CheckoutPage {
  readonly addressHeading: Locator;
  readonly reviewHeading: Locator;
  readonly orderTable: OrderTable;
  private readonly comment: Locator;
  private readonly placeOrderLink: Locator;

  constructor(private readonly page: Page) {
    this.addressHeading = page.getByRole('heading', {
      name: 'Address Details',
    });
    this.reviewHeading = page.getByRole('heading', {
      name: 'Review Your Order',
    });
    this.orderTable = new OrderTable(page);
    this.comment = page.locator('section').getByRole('textbox');
    this.placeOrderLink = page.getByRole('link', {
      name: 'Place Order',
    });
  }

  async expectAddresses(user: Pick<User, 'title' | 'address'>): Promise<void> {
    const { address } = user;
    for (const heading of ['Your delivery address', 'Your billing address']) {
      const addressHeading = this.page.getByRole('heading', {
        name: heading,
      });
      const block = this.page.getByRole('list').filter({ has: addressHeading });
      await expect(addressHeading).toBeVisible();
      await expect(block.getByRole('listitem')).toHaveText([
        heading,
        `${user.title}. ${address.firstName} ${address.lastName}`,
        address.company,
        address.primaryLine,
        address.secondaryLine,
        `${address.city} ${address.state} ${address.postalCode}`,
        address.country,
        address.phone,
      ]);
    }
  }

  async placeOrder(comment: string): Promise<void> {
    await this.comment.fill(comment);
    await this.placeOrderLink.click();
  }
}
