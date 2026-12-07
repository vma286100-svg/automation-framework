import { expect, type Locator, type Page } from '@playwright/test';
import type {
  Address,
  MarketingPreferences,
  User,
} from '@src/models/user.model';

export class SignupPage {
  readonly heading: Locator;

  // Account information
  private readonly titleOptions: Locator;
  private readonly name: Locator;
  private readonly email: Locator;
  private readonly password: Locator;
  private readonly daySelect: Locator;
  private readonly monthSelect: Locator;
  private readonly yearSelect: Locator;

  // Marketing preferences
  private readonly newsletterCheckbox: Locator;
  private readonly specialOffersCheckbox: Locator;

  // Address information
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly company: Locator;
  private readonly primaryAddress: Locator;
  private readonly secondaryAddress: Locator;
  private readonly countrySelect: Locator;
  private readonly state: Locator;
  private readonly city: Locator;
  private readonly postalCode: Locator;
  private readonly phone: Locator;

  // Actions
  private readonly createAccountButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole('heading', {
      name: 'Enter Account Information',
    });
    this.titleOptions = page.getByTestId('title');
    this.name = page.getByTestId('name');
    this.email = page.getByTestId('email');
    this.password = page.getByTestId('password');
    this.daySelect = page.getByTestId('days');
    this.monthSelect = page.getByTestId('months');
    this.yearSelect = page.getByTestId('years');
    this.newsletterCheckbox = page.getByRole('checkbox', {
      name: 'Sign up for our newsletter!',
    });
    this.specialOffersCheckbox = page.getByRole('checkbox', {
      name: 'Receive special offers from our partners!',
    });
    this.firstName = page.getByTestId('first_name');
    this.lastName = page.getByTestId('last_name');
    this.company = page.getByTestId('company');
    this.primaryAddress = page.getByTestId('address');
    this.secondaryAddress = page.getByTestId('address2');
    this.countrySelect = page.getByTestId('country');
    this.state = page.getByTestId('state');
    this.city = page.getByTestId('city');
    this.postalCode = page.getByTestId('zipcode');
    this.phone = page.getByTestId('mobile_number');
    this.createAccountButton = page.getByTestId('create-account');
  }

  async expectPrefilledDetails({
    name,
    email,
  }: Pick<User, 'name' | 'email'>): Promise<void> {
    await expect(this.name).toHaveValue(name);
    await expect(this.name).toBeEditable();
    await expect(this.email).toHaveValue(email);
    await expect(this.email).not.toBeEditable();
  }

  private async fillAccountDetails({
    title,
    password,
    birth,
  }: Pick<User, 'title' | 'password' | 'birth'>): Promise<void> {
    await this.titleOptions.getByRole('radio', { name: `${title}.` }).check();
    await this.password.fill(password);
    await this.daySelect.selectOption(birth.day);
    await this.monthSelect.selectOption(birth.month);
    await this.yearSelect.selectOption(birth.year);
  }

  private async setMarketingPreferences({
    newsletter,
    specialOffers,
  }: MarketingPreferences): Promise<void> {
    await this.newsletterCheckbox.setChecked(newsletter);
    await this.specialOffersCheckbox.setChecked(specialOffers);
  }

  private async fillAddress(address: Address): Promise<void> {
    await this.firstName.fill(address.firstName);
    await this.lastName.fill(address.lastName);
    await this.company.fill(address.company);
    await this.primaryAddress.fill(address.primaryLine);
    await this.secondaryAddress.fill(address.secondaryLine);
    await this.countrySelect.selectOption({ label: address.country });
    await this.state.fill(address.state);
    await this.city.fill(address.city);
    await this.postalCode.fill(address.postalCode);
    await this.phone.fill(address.phone);
  }

  async fillRegistrationForm(user: User): Promise<void> {
    await this.fillAccountDetails(user);
    await this.setMarketingPreferences(user.marketingPreferences);
    await this.fillAddress(user.address);
  }

  async createAccount(): Promise<void> {
    await this.createAccountButton.click();
  }
}
