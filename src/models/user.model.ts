export interface Credentials {
  readonly email: string;
  readonly password: string;
}

export interface Address {
  readonly firstName: string;
  readonly lastName: string;
  readonly company: string;
  readonly primaryLine: string;
  readonly secondaryLine: string;
  readonly country: string;
  readonly state: string;
  readonly city: string;
  readonly postalCode: string;
  readonly phone: string;
}

export interface MarketingPreferences {
  readonly newsletter: boolean;
  readonly specialOffers: boolean;
}

export interface User extends Credentials {
  readonly name: string;
  readonly title: 'Mr' | 'Mrs';
  readonly birth: {
    readonly day: string;
    readonly month: string;
    readonly year: string;
  };
  readonly address: Address;
  readonly marketingPreferences: MarketingPreferences;
}
