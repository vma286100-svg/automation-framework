import type { Locator, Page } from '@playwright/test';
import type { Credentials } from '@src/models/user.model';

export class LoginPage {
  readonly signupHeading: Locator;
  readonly loginHeading: Locator;
  private readonly signupName: Locator;
  private readonly signupEmail: Locator;
  private readonly signupButton: Locator;
  private readonly loginEmail: Locator;
  private readonly loginPassword: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    this.signupHeading = page.getByRole('heading', {
      name: 'New User Signup!',
    });
    this.loginHeading = page.getByRole('heading', {
      name: 'Login to your account',
    });
    this.signupName = page.getByTestId('signup-name');
    this.signupEmail = page.getByTestId('signup-email');
    this.signupButton = page.getByRole('button', {
      name: 'Signup',
    });
    this.loginEmail = page.getByTestId('login-email');
    this.loginPassword = page.getByTestId('login-password');
    this.loginButton = page.getByRole('button', {
      name: 'Login',
    });
  }

  async submitSignup(name: string, email: string): Promise<void> {
    await this.signupName.fill(name);
    await this.signupEmail.fill(email);
    await this.signupButton.click();
  }

  async login({ email, password }: Credentials): Promise<void> {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }
}
