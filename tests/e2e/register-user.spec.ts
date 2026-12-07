import { expect, test } from '../../src/fixtures/test.fixture';

test.describe('TC01 - Registration', () => {
  test.beforeEach('Open the homepage', async ({ homePage }) => {
    await homePage.open();
  });

  test('Register user', async ({
    homePage,
    header,
    loginPage,
    signupPage,
    accountStatusPage,
    testUser: registrationUser,
  }) => {
    await test.step('Start signup', async () => {
      await header.openLogin();
      await expect(loginPage.signupHeading).toBeVisible();
      await loginPage.submitSignup(
        registrationUser.name,
        registrationUser.email,
      );
    });

    await test.step('Fill in the signup form and create the account', async () => {
      await expect(signupPage.heading).toBeVisible();
      await signupPage.expectPrefilledDetails(registrationUser);
      await signupPage.fillRegistrationForm(registrationUser);
      await signupPage.createAccount();
      await expect(accountStatusPage.created).toBeVisible();
      await accountStatusPage.continueToHome();
      await homePage.expectLoaded();
      await expect(header.loggedInUsername).toBeVisible();
      await expect(header.loggedInUsername).toHaveText(registrationUser.name);
    });

    await test.step('Delete the account and return to the home page', async () => {
      await header.deleteAccount();
      await expect(accountStatusPage.deleted).toBeVisible();
      await expect(header.loggedInUsername).toBeHidden();
      await accountStatusPage.continueToHome();
      await homePage.expectLoaded();
    });
  });

  test.afterEach(
    'Clean up the registration account',
    async ({ accountsApi, testUser: registrationUser }) => {
      if (await accountsApi.exists(registrationUser.email)) {
        await accountsApi.delete(registrationUser);
      }
    },
  );
});
