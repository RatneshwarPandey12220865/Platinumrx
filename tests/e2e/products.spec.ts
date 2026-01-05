import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { USERS, SORT_OPTIONS } from '../utils/testData';
import { isAscending, isDescending } from '../utils/helpers';

// Products page testing
// Tests for product listing, add to cart, sorting etc.

test.describe('Products Page Tests', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  // Login before running each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    
    // Do login first
    await loginPage.goto();
    await loginPage.login(USERS.STANDARD.username, USERS.STANDARD.password);
    
    // Wait for page to load
    await page.waitForURL(/.*inventory.html/);
    console.log('Logged in successfully');
  });

  // Test: Check if all products are showing
  test('@smoke @regression TC07 - Verify all products are displayed', async ({ page }) => {
    console.log('Counting products on page...');
    let productCount = await productsPage.getProductCount();

    // SauceDemo website has 6 products
    expect(productCount).toBe(6);
    console.log('Product count verified: 6 products found');
  });

  // Test: Add one product to cart
  test('@smoke @regression TC08 - Add product to cart successfully', async ({ page }) => {
    console.log('Testing add to cart...');
    let productName = 'sauce-labs-backpack';

    await productsPage.addProductToCart(productName);
    let cartCount = await productsPage.getCartCount();

    // Cart should show 1 item
    expect(cartCount).toBe('1');
    console.log('Product added successfully');
  });

  // Test: Add multiple products
  test('@regression TC09 - Add multiple products to cart', async ({ page }) => {
    console.log('Adding 3 products to cart...');
    let products = ['sauce-labs-backpack', 'sauce-labs-bike-light', 'sauce-labs-bolt-t-shirt'];

    // Add each product using for loop
    for (let i = 0; i < products.length; i++) {
      await productsPage.addProductToCart(products[i]);
    }
    
    let cartCount = await productsPage.getCartCount();
    expect(cartCount).toBe('3');
    console.log('All 3 products added!');
  });

  test('@regression TC10 - Sort products by name (A to Z)', async ({ page }) => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.NAME_ASC);
    const productNames = await productsPage.getAllProductNames();

    // Assert - Check if sorted alphabetically
    const sortedNames = [...productNames].sort();
    expect(productNames).toEqual(sortedNames);
  });

  test('@regression TC11 - Sort products by name (Z to A)', async ({ page }) => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.NAME_DESC);
    const productNames = await productsPage.getAllProductNames();

    // Assert - Check if sorted in reverse alphabetical order
    const sortedNames = [...productNames].sort().reverse();
    expect(productNames).toEqual(sortedNames);
  });

  test('@regression TC12 - Sort products by price (Low to High)', async ({ page }) => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.PRICE_LOW_TO_HIGH);
    const prices = await productsPage.getAllProductPrices();

    // Assert - Check if prices are in ascending order
    expect(isAscending(prices)).toBeTruthy();
  });

  test('@regression TC13 - Sort products by price (High to Low)', async ({ page }) => {
    // Act
    await productsPage.sortProducts(SORT_OPTIONS.PRICE_HIGH_TO_LOW);
    const prices = await productsPage.getAllProductPrices();

    // Assert - Check if prices are in descending order
    expect(isDescending(prices)).toBeTruthy();
  });

  test('@smoke @regression TC14 - Navigate to cart page', async ({ page }) => {
    // Arrange - Add at least one item to cart
    await productsPage.addProductToCart('sauce-labs-backpack');

    // Act
    await productsPage.goToCart();

    // Assert
    await expect(page).toHaveURL(/.*cart.html/);
  });

  test('@regression TC15 - Verify product details are displayed', async ({ page }) => {
    // Act
    const productNames = await productsPage.getAllProductNames();
    const productPrices = await productsPage.getAllProductPrices();

    // Assert - All products have names and prices
    expect(productNames.length).toBeGreaterThan(0);
    expect(productPrices.length).toBeGreaterThan(0);
    expect(productNames.length).toBe(productPrices.length);
    
    // Verify no empty names
    productNames.forEach(name => {
      expect(name.length).toBeGreaterThan(0);
    });
    
    // Verify all prices are positive numbers
    productPrices.forEach(price => {
      expect(price).toBeGreaterThan(0);
    });
  });
});
