import { test, expect } from '@playwright/test';

test('Search product and verify item in cart', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.getByRole('link', { name: ' Products' }).click();
  await page.getByRole('textbox', { name: 'Search Product' }).fill('top');
  await page.locator('#submit_search').click();
  await page.getByText('Add to cart').nth(3).click();
  await page.getByRole('link', { name: 'View Cart' }).click();
  await expect(page.getByRole('link', { name: 'Winter Top' })).toBeVisible();
});