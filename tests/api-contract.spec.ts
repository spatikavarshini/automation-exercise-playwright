import { test, expect } from '@playwright/test';

test.describe('API Contract & Negative Testing', () => {
  test('GET /api/productsList returns valid product schema', async ({ request }) => {
    const response = await request.get('/api/productsList');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);

    // Schema check on the first product object
    const firstProduct = body.products[0];
    expect(firstProduct).toHaveProperty('id');
    expect(typeof firstProduct.id).toBe('number');
    expect(firstProduct).toHaveProperty('name');
    expect(typeof firstProduct.name).toBe('string');
    expect(firstProduct).toHaveProperty('price');
    expect(typeof firstProduct.price).toBe('string');
    expect(firstProduct).toHaveProperty('brand');
    expect(firstProduct).toHaveProperty('category');
  });

  test('POST /api/productsList returns 405 Method Not Allowed', async ({ request }) => {
    const response = await request.post('/api/productsList');
    expect(response.status()).toBe(200); // AutomationExercise wraps HTTP code in JSON body

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('This request method is not supported');
  });

  test('POST /api/searchProduct without search_product parameter returns 400', async ({ request }) => {
    const response = await request.post('/api/searchProduct');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('Bad request, search_product parameter is missing');
  });
});