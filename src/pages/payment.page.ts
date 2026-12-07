import type { Locator, Page } from '@playwright/test';
import type { PaymentDetails } from '@src/models/order.model';

export class PaymentPage {
  readonly heading: Locator;
  readonly orderPlaced: Locator;
  readonly confirmation: Locator;
  private readonly cardholder: Locator;
  private readonly number: Locator;
  private readonly cvc: Locator;
  private readonly expiryMonth: Locator;
  private readonly expiryYear: Locator;
  private readonly pay: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', {
      name: 'Payment',
    });
    this.orderPlaced = page.getByRole('heading', {
      name: 'Order Placed!',
    });
    this.confirmation = page.getByText(
      'Congratulations! Your order has been confirmed!',
    );
    this.cardholder = page.getByTestId('name-on-card');
    this.number = page.getByTestId('card-number');
    this.cvc = page.getByTestId('cvc');
    this.expiryMonth = page.getByTestId('expiry-month');
    this.expiryYear = page.getByTestId('expiry-year');
    this.pay = page.getByRole('button', {
      name: 'Pay and Confirm Order',
    });
  }

  async submitPayment(payment: PaymentDetails): Promise<void> {
    await this.cardholder.fill(payment.cardholder);
    await this.number.fill(payment.number);
    await this.cvc.fill(payment.cvc);
    await this.expiryMonth.fill(payment.expiryMonth);
    await this.expiryYear.fill(payment.expiryYear);
    await this.pay.click();
  }
}
