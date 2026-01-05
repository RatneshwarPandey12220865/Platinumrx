import { Page } from '@playwright/test';

// Cart Page - where we see items added to cart
export class CartPage {
  page: Page;
  
  // Locators for cart page elements
  cartItem = '.cart_item';
  checkoutButton = '#checkout';
  continueShoppingButton = '#continue-shopping';
  removeButton = '[data-test^="remove"]';
  cartQuantity = '.cart_quantity';

  constructor(page: Page) {
    this.page = page;
    console.log('CartPage initialized');
  }

  // Get how many items are in cart
  async getItemCount() {
    let count = await this.page.locator(this.cartItem).count();
    console.log('Items in cart:', count);
    return count;
  }

  // Click checkout button
  async checkout() {
    console.log('Clicking checkout button...');
    await this.page.click(this.checkoutButton);
  }

  // Remove item from cart
  async removeItem(productName: string) {
    console.log('Removing item:', productName);
    let productId = productName.toLowerCase().replace(/\s+/g, '-');
    await this.page.click(`[data-test="remove-${productId}"]`);
  }

  // Continue shopping button click
  async continueShopping() {
    console.log('Continuing shopping...');
    await this.page.click(this.continueShoppingButton);
  }

  // Get names of all items in cart
  async getCartItemNames() {
    let names = await this.page.locator('.inventory_item_name').allTextContents();
    return names;
  }
}
