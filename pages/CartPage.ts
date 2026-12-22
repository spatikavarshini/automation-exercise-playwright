import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartTable: Locator;
  readonly cartRows: Locator;
  readonly proceedToCheckoutBtn: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutBtn = page.getByText('Proceed To Checkout');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  async goto() {
    await this.page.goto('/view_cart');
  }

  async verifyItemCount(expectedCount: number) {
    await expect(this.cartRows).toHaveCount(expectedCount);
  }

  async verifyProductInCart(productName: string) {
    await expect(this.cartTable).toContainText(productName);
  }

  async removeItemByIndex(index: number) {
    await this.cartRows.nth(index).locator('.cart_quantity_delete').click();
  }

  async verifyCartIsEmpty() {
    await expect(this.emptyCartMessage).toBeVisible();
  }
}