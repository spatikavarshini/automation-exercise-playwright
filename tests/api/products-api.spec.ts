import { test, expect } from '@playwright/test';

test.describe('AutomationExercise API - Products', () => {
  test('GET /api/productsList returns valid product catalog', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/productsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBeTruthy();
    expect(body.products.length).toBeGreaterThan(0);

    // Contract check on the first product item
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(firstProduct).toHaveProperty('name');
    expect(firstProduct).toHaveProperty('price');
    expect(firstProduct).toHaveProperty('category');
  });

  test('POST /api/searchProduct filters matching items', async ({ request }) => {
    const response = await request.post('https://automationexercise.com/api/searchProduct', {
      form: {
        search_product: 'tshirt',
      },
    });
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });
});