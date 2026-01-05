import { Page } from '@playwright/test';

// Checkout Page - final step before purchase
export class CheckoutPage {
  page: Page;
  
  // All the input fields and buttons
  firstNameInput = '#first-name';
  lastNameInput = '#last-name';
  postalCodeInput = '#postal-code';
  continueButton = '#continue';
  finishButton = '#finish';
  cancelButton = '#cancel';
  errorMessage = '[data-test="error"]';
  completeHeader = '.complete-header';
  summarySubtotal = '.summary_subtotal_label';
  summaryTax = '.summary_tax_label';
  summaryTotal = '.summary_total_label';

  constructor(page: Page) {
    this.page = page;
    console.log('CheckoutPage ready');
  }

  // Fill all the checkout information
  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string) {
    console.log('Filling checkout form...');
    
    // Type first name
    await this.page.fill(this.firstNameInput, firstName);
    
    // Type last name
    await this.page.fill(this.lastNameInput, lastName);
    
    // Type postal code
    await this.page.fill(this.postalCodeInput, postalCode);
    
    console.log('Form filled successfully');
  }

  // Click continue button
  async continue() {
    console.log('Clicking continue...');
    await this.page.click(this.continueButton);
  }

  // Click finish button to complete order
  async finish() {
    console.log('Finishing order...');
    await this.page.click(this.finishButton);
  }

  // Get the success message
  async getCompletionMessage() {
    let message = await this.page.textContent(this.completeHeader);
    if (message == null) {
      message = '';
    }
    console.log('Completion message:', message);
    return message;
  }

  // Check if order completed successfully
  async isOrderComplete() {
    let isComplete = await this.page.isVisible(this.completeHeader);
    console.log('Is order complete?', isComplete);
    return isComplete;
  }

  // Get order summary with prices
  async getOrderSummary() {
    let subtotalText = await this.page.textContent(this.summarySubtotal);
    let taxText = await this.page.textContent(this.summaryTax);
    let totalText = await this.page.textContent(this.summaryTotal);
    
    // Handle null values
    if (subtotalText == null) subtotalText = '';
    if (taxText == null) taxText = '';
    if (totalText == null) totalText = '';
    
    // Remove $ and other characters to get numbers
    let subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));
    let tax = parseFloat(taxText.replace(/[^0-9.]/g, ''));
    let total = parseFloat(totalText.replace(/[^0-9.]/g, ''));

    return {
      subtotal: subtotal,
      tax: tax,
      total: total
    };
  }

  // Cancel the checkout
  async cancel() {
    await this.page.click(this.cancelButton);
  }
}
