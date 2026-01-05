import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { USERS, ERROR_MESSAGES } from '../utils/testData';

// Login tests - Testing login functionality
// I created this test file to check if login is working properly

test.describe('Login Functionality Tests', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  // This runs before each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    await loginPage.goto();
  });

  // Test Case 1: Login with correct username and password
  test('@smoke @regression TC01 - Successful login with valid credentials', async ({ page }) => {
    console.log('Starting test: Valid login');
    
    // Getting user credentials from testData file
    let username = USERS.STANDARD.username;
    let password = USERS.STANDARD.password;

    // Try to login
    await loginPage.login(username, password);

    // Check if we reached products page
    await expect(page).toHaveURL(/.*inventory.html/);
    let isOnProducts = await productsPage.isOnProductsPage();
    expect(isOnProducts).toBeTruthy();
    
    console.log('Test passed!');\n  });

  // Test Case 2: Try to login with locked user
  test('@regression TC02 - Login fails with locked out user', async ({ page }) => {
    console.log('Testing locked user');
    
    let username = USERS.LOCKED.username;
    let password = USERS.LOCKED.password;

    await loginPage.login(username, password);

    // Should show error message
    let isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBeTruthy();
    
    let errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(ERROR_MESSAGES.LOCKED_USER);
  });

  // Test Case 3: Wrong username and password
  test('@regression TC03 - Login fails with invalid credentials', async ({ page }) => {
    console.log('Testing wrong credentials');
    
    let invalidUsername = 'invalid_user';
    let invalidPassword = 'wrong_password';

    await loginPage.login(invalidUsername, invalidPassword);

    // Error should appear
    let isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBeTruthy();
    
    let errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(ERROR_MESSAGES.INVALID_CREDENTIALS);
  });

  // Test Case 4: Empty username field
  test('@regression TC04 - Login fails with empty username', async ({ page }) => {
    await loginPage.login('', 'secret_sauce');

    let isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBeTruthy();
    
    let errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(ERROR_MESSAGES.MISSING_USERNAME);
  });

  // Test Case 5: Empty password field
  test('@regression TC05 - Login fails with empty password', async ({ page }) => {
    await loginPage.login('standard_user', '');

    let isErrorVisible = await loginPage.isErrorVisible();
    expect(isErrorVisible).toBeTruthy();
    
    let errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toContain(ERROR_MESSAGES.MISSING_PASSWORD);
  });

  // Test Case 6: Check if all fields are visible
  test('@regression TC06 - UI elements are visible on login page', async ({ page }) => {
    // Checking if username, password fields and button are showing
    await expect(page.locator(loginPage.usernameInput)).toBeVisible();
    await expect(page.locator(loginPage.passwordInput)).toBeVisible();
    await expect(page.locator(loginPage.loginButton)).toBeVisible();
    console.log('All UI elements verified');
  });
});
