import { randomUUID } from 'node:crypto';
import type { User } from '@src/models/user.model';

export function createUser(): User {
  return {
    name: 'QA Shopper',
    email: `idt-${randomUUID()}@example.com`,
    password: 'Synthetic123!',
    title: 'Mr',
    birth: { day: '12', month: '5', year: '1990' },
    marketingPreferences: { newsletter: true, specialOffers: true },
    address: {
      firstName: 'QA',
      lastName: 'Shopper',
      company: 'Example Testing',
      primaryLine: '100 Sample Lane',
      secondaryLine: 'Suite 2',
      country: 'United States',
      state: 'California',
      city: 'Sample City',
      postalCode: '90001',
      phone: '2025550142',
    },
  };
}
