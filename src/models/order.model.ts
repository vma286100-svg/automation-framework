export interface OrderLine {
  readonly name: string;
  readonly unitPrice: number;
  readonly quantity: number;
}

export interface PaymentDetails {
  readonly cardholder: string;
  readonly number: string;
  readonly cvc: string;
  readonly expiryMonth: string;
  readonly expiryYear: string;
}
