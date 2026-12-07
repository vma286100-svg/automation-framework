import { orderComment, paymentDetails } from '../../src/data/payment.data';
import { checkoutItems } from '../../src/data/products.data';
import { expect, test } from '../../src/fixtures/test.fixture';

test.describe('TC16 - Checkout', () => {
  test.beforeEach(
    'Create the checkout account and open the homepage',
    async ({ accountsApi, testUser: checkoutUser, homePage }) => {
      await accountsApi.create(checkoutUser);
      await homePage.open();
    },
  );

  test('Log in before checkout', async ({
    homePage,
    header,
    loginPage,
    testUser: checkoutUser,
    productCards,
    cartModal,
    cartPage,
    checkoutPage,
    paymentPage,
    accountStatusPage,
  }) => {
    await test.step('Log in', async () => {
      await header.openLogin();
      await expect(loginPage.loginHeading).toBeVisible();
      await loginPage.login(checkoutUser);
      await expect(header.loggedInUsername).toBeVisible();
      await expect(header.loggedInUsername).toHaveText(checkoutUser.name);
    });

    await test.step('Add both products and verify the cart', async () => {
      for (const item of checkoutItems) {
        await productCards.addProductToCart(item.name);
        await expect(cartModal.confirmation).toBeVisible();
        await cartModal.continueShopping();
      }
      await header.openCart();
      await expect(cartPage.breadcrumb).toBeVisible();
      await cartPage.orderTable.expectItems(checkoutItems);
    });

    await test.step('Review the order and proceed to payment', async () => {
      await cartPage.proceedToCheckout();
      await expect(checkoutPage.addressHeading).toBeVisible();
      await checkoutPage.expectAddresses(checkoutUser);
      await expect(checkoutPage.reviewHeading).toBeVisible();
      await checkoutPage.orderTable.expectItems(checkoutItems);
      const total = checkoutItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
      );
      await expect(checkoutPage.orderTable.grandTotal).toHaveText(
        `Rs. ${total}`,
      );
      await checkoutPage.placeOrder(orderComment);
    });

    await test.step('Pay and confirm the order', async () => {
      await expect(paymentPage.heading).toBeVisible();
      await paymentPage.submitPayment(paymentDetails);
      await expect(paymentPage.orderPlaced).toBeVisible();
      await expect(paymentPage.confirmation).toBeVisible();
    });

    await test.step('Delete the account and return to the home page', async () => {
      await header.deleteAccount();
      await expect(accountStatusPage.deleted).toBeVisible();
      await accountStatusPage.continueToHome();
      await homePage.expectLoaded();
    });
  });

  test.afterEach(
    'Clean up the checkout account',
    async ({ accountsApi, testUser: checkoutUser }) => {
      if (await accountsApi.exists(checkoutUser.email)) {
        await accountsApi.delete(checkoutUser);
      }
    },
  );
});
