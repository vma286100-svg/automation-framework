import type { PaymentDetails } from '@src/models/order.model';

export const paymentDetails: PaymentDetails = {
  cardholder: 'QA Shopper',
  number: '4111111111111111',
  cvc: '123',
  expiryMonth: '12',
  expiryYear: '2035',
};

export const orderComment = 'Synthetic order for Automation Exercise TC16.';
