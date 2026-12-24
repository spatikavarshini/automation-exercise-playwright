import { test, expect } from '@playwright/test';

const searchTerms = ['Blue Top', 'Tshirt', 'Dress'];

test.describe('Cross-Layer Hybrid Validation (API + UI)', () => {
  for (const term of searchTerms) {
    test(`UI search results match API response for "${term}"`, async ({ page, request }) => {
      // 1. Query the backend API directly (Source of Truth)
      const apiResponse = await request.post('/api/searchProduct', {
        form: {
          search_product: term,
        },
      });
      expect(apiResponse.status()).toBe(200);

      const apiBody = await apiResponse.json();
      expect(apiBody.responseCode).toBe(200);
      const apiProducts: Array<{ name: string; price: string }> = apiBody.products;
      expect(apiProducts.length).toBeGreaterThan(0);

      // 2. Perform the exact same search in the UI
      await page.goto('/products');
      await page.locator('#search_product').fill(term);
      await page.locator('#submit_search').click();

      // 3. Cross-layer assertion: UI product count matches API count
      const uiCards = page.locator('.features_items .product-image-wrapper');
      await expect(uiCards).toHaveCount(apiProducts.length);

      // 4. Verify the first product name returned by the API appears in the UI
      await expect(page.locator('.features_items')).toContainText(apiProducts[0].name);
    });
  }
});