import { test as base, type BrowserContext } from '@playwright/test';
import { AccountsApi } from '../api/accounts.api';
import { CartModal } from '../components/cart-modal.component';
import { Footer } from '../components/footer.component';
import { Header } from '../components/header.component';
import { ProductCards } from '../components/product-card.component';
import { createUser } from '../factories/user.factory';
import type { User } from '../models/user.model';
import { AccountStatusPage } from '../pages/account-status.page';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { PaymentPage } from '../pages/payment.page';
import { ProductsPage } from '../pages/products.page';
import { SignupPage } from '../pages/signup.page';

interface Fixtures {
  homePage: HomePage;
  loginPage: LoginPage;
  signupPage: SignupPage;
  accountStatusPage: AccountStatusPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  header: Header;
  footer: Footer;
  productCards: ProductCards;
  cartModal: CartModal;
  accountsApi: AccountsApi;
  testUser: User;
}

async function blockAds(
  context: BrowserContext,
  baseURL?: string,
): Promise<void> {
  const appOrigin = baseURL && new URL(baseURL).origin;
  await context.route(
    (url) =>
      url.origin !== appOrigin &&
      (url.hostname === 'pagead2.googlesyndication.com' ||
        url.hostname.endsWith('.doubleclick.net')),
    (route) => route.abort(),
  );
}

export const test = base.extend<Fixtures>({
  context: async ({ context, baseURL }, use) => {
    await blockAds(context, baseURL);
    await use(context);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  accountStatusPage: async ({ page }, use) => {
    await use(new AccountStatusPage(page));
  },
  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
  header: async ({ page }, use) => {
    await use(new Header(page));
  },
  footer: async ({ page }, use) => {
    await use(new Footer(page));
  },
  productCards: async ({ page }, use) => {
    await use(new ProductCards(page));
  },
  cartModal: async ({ page }, use) => {
    await use(new CartModal(page));
  },
  accountsApi: async ({ request }, use) => {
    await use(new AccountsApi(request));
  },
  testUser: async ({}, use) => {
    await use(createUser());
  },
});

export { expect } from '@playwright/test';
