import { test, expect } from '@playwright/test';

test.describe('Network Interception & Mocking', () => {
  test('blocks third-party ad requests while loading products page', async ({ page }) => {
    const blockedRequests: string[] = [];

    // Abort ad & analytics traffic to speed up page loads and reduce flakiness
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (
        url.includes('doubleclick.net') ||
        url.includes('googlesyndication.com') ||
        url.includes('google-analytics.com')
      ) {
        blockedRequests.push(url);
        return route.abort();
      }
      return route.continue();
    });

    await page.goto('/products');
    await expect(page.locator('.features_items')).toBeVisible();
    console.log(`Blocked ${blockedRequests.length} ad/tracking request(s).`);
  });

  test('mocks a 500 Internal Server Error on the products API', async ({ page }) => {
    await page.route('**/api/productsList', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          responseCode: 500,
          message: 'Internal Server Error (mocked)',
        }),
      });
    });

    // Trigger the intercepted request from inside the browser context
    await page.goto('/products');
    const result = await page.evaluate(async () => {
      const res = await fetch('/api/productsList');
      return {
        status: res.status,
        data: await res.json(),
      };
    });

    expect(result.status).toBe(500);
    expect(result.data.responseCode).toBe(500);
    expect(result.data.message).toContain('Internal Server Error');
  });

  test('mocks an empty products response for edge-case handling', async ({ page }) => {
    await page.route('**/api/productsList', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          responseCode: 200,
          products: [],
        }),
      });
    });

    await page.goto('/products');
    const result = await page.evaluate(async () => {
      const res = await fetch('/api/productsList');
      return await res.json();
    });

    expect(result.responseCode).toBe(200);
    expect(result.products).toHaveLength(0);
  });
});