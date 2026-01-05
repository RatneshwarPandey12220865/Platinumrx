import { Page } from '@playwright/test';

// Products page - this page shows all the products after login
export class ProductsPage {
  page: Page;
  
  // All the selectors for products page
  inventoryContainer = '.inventory_container';
  inventoryItem = '.inventory_item';
  addToCartButton = '[data-test^="add-to-cart"]';
  removeButton = '[data-test^="remove"]';
  shoppingCartBadge = '.shopping_cart_badge';
  shoppingCartLink = '.shopping_cart_link';
  productSortDropdown = '.product_sort_container';

  constructor(page: Page) {
    this.page = page;
    console.log('ProductsPage object created');
  }

  // Check if we are on products page
  async isOnProductsPage() {
    let isVisible = await this.page.isVisible(this.inventoryContainer);
    console.log('Are we on products page?', isVisible);
    return isVisible;
  }

  // Count how many products are shown
  async getProductCount() {
    let count = await this.page.locator(this.inventoryItem).count();
    console.log('Total products found:', count);
    return count;
  }

  // Add a product to cart
  async addProductToCart(productName: string) {
    console.log('Adding product to cart:', productName);
    // Convert product name to match button selector
    let productId = productName.toLowerCase().replace(/\s+/g, '-');
    let buttonSelector = `[data-test="add-to-cart-${productId}"]`;
    await this.page.click(buttonSelector);
    console.log('Product added!');
  }

  // Get number of items in cart
  async getCartCount() {
    let countText = await this.page.textContent(this.shoppingCartBadge);
    if (countText == null) {
      countText = '0';
    }
    return countText;
  }

  // Click on cart icon to go to cart page
  async goToCart() {
    console.log('Going to cart page...');
    await this.page.click(this.shoppingCartLink);
  }

  // Sort products by different options
  async sortProducts(sortOption: string) {
    console.log('Sorting products by:', sortOption);
    await this.page.selectOption(this.productSortDropdown, sortOption);
  }

  // Get all product names from the page
  async getAllProductNames() {
    let names = await this.page.locator('.inventory_item_name').allTextContents();
    console.log('Product names:', names);
    return names;
  }

  // Get all product prices
  async getAllProductPrices() {
    let priceTexts = await this.page.locator('.inventory_item_price').allTextContents();
    // Convert price strings to numbers
    let prices = [];
    for (let i = 0; i < priceTexts.length; i++) {
      let priceNumber = parseFloat(priceTexts[i].replace('$', ''));
      prices.push(priceNumber);
    }
    return prices;
  }
}
