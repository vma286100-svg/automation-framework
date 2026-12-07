import type { OrderLine } from '@src/models/order.model';

export const jeansSearch = {
  term: 'jeans',
  expectedNames: [
    'Soft Stretch Jeans',
    'Regular Fit Straight Jeans',
    'Grunt Blue Slim Fit Jeans',
  ],
};

export const checkoutItems: OrderLine[] = [
  { name: 'Blue Top', unitPrice: 500, quantity: 1 },
  { name: 'Men Tshirt', unitPrice: 400, quantity: 1 },
];
