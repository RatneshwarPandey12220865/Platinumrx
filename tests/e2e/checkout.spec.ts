import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { USERS, CHECKOUT_INFO } from '../utils/testData';

/**
 * Test Suite: End-to-End Shopping Flow
 * Tests complete user journey from login to order completion
 */

test.describe('E2E Shopping Flow Tests', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    
    // Login before each test
    await loginPage.goto();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    await page.waitForURL(/.*inventory.html/);
  });

  test('@smoke @e2e TC16 - Complete purchase flow with single product', async ({ page }) => {
    // Step 1: Add product to cart
    await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.goToCart();
    
    // Step 2: Verify cart
    await expect(page).toHaveURL(/.*cart.html/);
    const itemCount = await cartPage.getItemCount();
    expect(itemCount).toBe(1);
    
    // Step 3: Proceed to checkout
    await cartPage.checkout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
    
    // Step 4: Fill checkout information
    const { firstName, lastName, postalCode } = CHECKOUT_INFO.VALID;
    await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await checkoutPage.continue();
    
    // Step 5: Review order
    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    
    // Step 6: Complete purchase
    await checkoutPage.finish();
    
    // Step 7: Verify order completion
    await expect(page).toHaveURL(/.*checkout-complete.html/);
    const isComplete = await checkoutPage.isOrderComplete();
    expect(isComplete).toBeTruthy();
    
    const completionMessage = await checkoutPage.getCompletionMessage();
    expect(completionMessage).toContain('Thank you for your order!');
  });

  test('@e2e @regression TC17 - Complete purchase flow with multiple products', async ({ page }) => {
    // Step 1: Add multiple products to cart
    const products = ['sauce-labs-backpack', 'sauce-labs-bike-light', 'sauce-labs-fleece-jacket'];
    for (const product of products) {
      await productsPage.addProductToCart(product);
    }
    
    // Step 2: Navigate to cart
    await productsPage.goToCart();
    const itemCount = await cartPage.getItemCount();
    expect(itemCount).toBe(3);
    
    // Step 3: Proceed to checkout
    await cartPage.checkout();
    
    // Step 4: Fill information and complete
    const { firstName, lastName, postalCode } = CHECKOUT_INFO.VALID;
    await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await checkoutPage.continue();
    await checkoutPage.finish();
    
    // Step 5: Verify completion
    const isComplete = await checkoutPage.isOrderComplete();
    expect(isComplete).toBeTruthy();
  });

  test('@e2e @regression TC18 - Remove item from cart and complete purchase', async ({ page }) => {
    // Step 1: Add two products
    await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.addProductToCart('sauce-labs-bike-light');
    await productsPage.goToCart();
    
    // Step 2: Remove one item
    let itemCount = await cartPage.getItemCount();
    expect(itemCount).toBe(2);
    
    await cartPage.removeItem('sauce-labs-backpack');
    itemCount = await cartPage.getItemCount();
    expect(itemCount).toBe(1);
    
    // Step 3: Complete checkout with remaining item
    await cartPage.checkout();
    const { firstName, lastName, postalCode } = CHECKOUT_INFO.VALID;
    await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await checkoutPage.continue();
    await checkoutPage.finish();
    
    // Verify completion
    const isComplete = await checkoutPage.isOrderComplete();
    expect(isComplete).toBeTruthy();
  });

  test('@e2e @regression TC19 - Verify order summary calculation', async ({ page }) => {
    // Step 1: Add product and checkout
    await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.goToCart();
    await cartPage.checkout();
    
    // Step 2: Fill info and continue to summary
    const { firstName, lastName, postalCode } = CHECKOUT_INFO.VALID;
    await checkoutPage.fillCheckoutInfo(firstName, lastName, postalCode);
    await checkoutPage.continue();
    
    // Step 3: Verify order summary calculations
    const summary = await checkoutPage.getOrderSummary();
    
    // Assert - Tax and total are calculated correctly
    expect(summary.subtotal).toBeGreaterThan(0);
    expect(summary.tax).toBeGreaterThan(0);
    expect(summary.total).toBeGreaterThan(summary.subtotal);
    
    // Verify total = subtotal + tax (allowing small floating point difference)
    const calculatedTotal = summary.subtotal + summary.tax;
    expect(Math.abs(summary.total - calculatedTotal)).toBeLessThan(0.01);
  });

  test('@e2e @regression TC20 - Continue shopping from cart', async ({ page }) => {
    // Step 1: Add product and go to cart
    await productsPage.addProductToCart('sauce-labs-backpack');
    await productsPage.goToCart();
    
    // Step 2: Continue shopping
    await cartPage.continueShopping();
    
    // Step 3: Verify back on products page
    await expect(page).toHaveURL(/.*inventory.html/);
    const isOnProducts = await productsPage.isOnProductsPage();
    expect(isOnProducts).toBeTruthy();
  });
});
