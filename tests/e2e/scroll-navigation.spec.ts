import { expect, test } from '@src/fixtures/test.fixture';

test.describe('TC25 - Scroll navigation', () => {
  test.beforeEach('Open the homepage', async ({ homePage }) => {
    await homePage.open();
  });

  test('Scroll to the bottom and return using the arrow', async ({
    homePage,
    footer,
  }) => {
    await test.step('Scroll down to Subscription', async () => {
      await footer.scrollIntoView();
      await footer.expectSubscriptionInViewport();
      await expect(homePage.scrollUpArrow).toBeVisible();
      await expect(homePage.scrollUpArrow).toBeInViewport();
    });

    await test.step('Click the arrow and verify the page returns to the top', async () => {
      await homePage.clickScrollUpArrow();
      await expect.poll(() => homePage.scrollPosition()).toBe(0);
      await expect(homePage.activePromotion).toBeInViewport();
    });
  });
});
