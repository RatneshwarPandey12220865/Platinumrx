import { Page } from '@playwright/test';

// This is my Login Page class
// I learned about Page Object Model from YouTube tutorials
export class LoginPage {
  page: Page; // storing the page object
  
  // These are the locators I found by inspecting the website
  usernameInput = '#user-name';
  passwordInput = '#password';
  loginButton = '#login-button';
  errorMessage = '[data-test="error"]';

  // Constructor to initialize page
  constructor(page: Page) {
    this.page = page;
    console.log('LoginPage initialized');
  }

  // Function to go to login page
  async goto() {
    console.log('Navigating to login page...');
    await this.page.goto('/');
  }

  // Function to perform login
  // Takes username and password as parameters
  async login(username: string, password: string) {
    console.log('Attempting login with username:', username);
    
    // Fill username field
    await this.page.fill(this.usernameInput, username);
    
    // Fill password field
    await this.page.fill(this.passwordInput, password);
    
    // Click on login button
    await this.page.click(this.loginButton);
    
    console.log('Login button clicked');
  }

  // Get the error message if login fails
  async getErrorMessage() {
    let errorText = await this.page.textContent(this.errorMessage);
    if (errorText == null) {
      errorText = '';
    }
    return errorText;
  }

  // Check if error is showing or not
  async isErrorVisible() {
    let visible = await this.page.isVisible(this.errorMessage);
    return visible;
  }
}
