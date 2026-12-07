import { expect, type APIRequestContext } from '@playwright/test';
import type { Credentials, User } from '@src/models/user.model';

interface AccountLookupResponse {
  responseCode: number;
  message?: string;
  user?: {
    email: string;
  };
}

export class AccountsApi {
  constructor(private readonly request: APIRequestContext) {}

  async create(user: User): Promise<void> {
    const response = await this.request.post('/api/createAccount', {
      form: accountForm(user),
    });

    expect(response.status(), 'Create account HTTP status').toBe(200);

    const body: unknown = await response.json();

    expect(body, 'Create account response').toMatchObject({
      responseCode: 201,
      message: 'User created!',
    });
  }

  async exists(email: string): Promise<boolean> {
    const response = await this.request.get('/api/getUserDetailByEmail', {
      params: { email },
    });

    expect(response.status(), 'Account lookup HTTP status').toBe(200);

    const body = (await response.json()) as AccountLookupResponse;

    if (body.responseCode === 404) {
      expect(body.message, 'Account not found response').toBe(
        'Account not found with this email, try another email!',
      );

      return false;
    }

    expect(body, 'Account lookup response').toMatchObject({
      responseCode: 200,
      user: { email },
    });

    return true;
  }

  async delete({ email, password }: Credentials): Promise<void> {
    const response = await this.request.delete('/api/deleteAccount', {
      form: { email, password },
    });

    expect(response.status(), 'Delete account HTTP status').toBe(200);

    const body: unknown = await response.json();

    expect(body, 'Delete account response').toMatchObject({
      responseCode: 200,
      message: 'Account deleted!',
    });
  }
}

function accountForm({ name, email, password, title, birth, address }: User) {
  return {
    name,
    email,
    password,
    title,
    birth_date: birth.day,
    birth_month: birth.month,
    birth_year: birth.year,
    firstname: address.firstName,
    lastname: address.lastName,
    company: address.company,
    address1: address.primaryLine,
    address2: address.secondaryLine,
    country: address.country,
    zipcode: address.postalCode,
    state: address.state,
    city: address.city,
    mobile_number: address.phone,
  };
}
