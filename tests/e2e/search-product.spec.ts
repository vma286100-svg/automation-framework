import { jeansSearch } from '@src/data/products.data';
import { expect, test } from '@src/fixtures/test.fixture';

test.describe('TC09 - Product search', () => {
  test.beforeEach('Open the homepage', async ({ homePage }) => {
    await homePage.open();
  });

  test('Search product', async ({ header, productsPage, productCards }) => {
    await test.step('Navigate to the product catalog', async () => {
      await header.openProducts();
      await expect(productsPage.allProducts).toBeVisible();
      await expect(
        productCards.named(jeansSearch.expectedNames[0]),
      ).toBeVisible();
    });

    await test.step('Search the catalog for jeans', async () => {
      await productsPage.searchProduct(jeansSearch.term);
      await expect(productsPage.searchResults).toBeVisible();
    });

    await test.step('Check the three expected results', async () => {
      await expect(productCards.cards).toHaveCount(
        jeansSearch.expectedNames.length,
      );
      for (const name of jeansSearch.expectedNames) {
        await expect(
          productCards.named(name),
          `Visible result for ${name}`,
        ).toBeVisible();
      }
    });
  });
});
