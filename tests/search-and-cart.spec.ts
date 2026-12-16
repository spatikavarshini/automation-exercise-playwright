import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('E-Commerce Product Search & Cart Workflows (POM)', () => {
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('Positive: Search for a valid product and add it to the cart', async ({ page }) => {
    await productsPage.searchForProduct('Blue Top');

    const count = await productsPage.productCards.count();
    expect(count).toBeGreaterThan(0);

    await productsPage.addFirstProductToCart();
    await expect(productsPage.viewCartLink).toBeVisible();

    await productsPage.viewCartLink.click();
    await expect(page).toHaveURL(/view_cart/);
    await expect(page.locator('#cart_info_table')).toContainText('Blue Top');
  });

  test('Negative: Search for a non-existent product returns zero results', async () => {
    await productsPage.searchForProduct('NonExistentQuantumGadget999');

    await expect(productsPage.productCards).toHaveCount(0);
  });
});