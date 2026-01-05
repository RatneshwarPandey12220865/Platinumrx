// This file contains all test data I use in my tests
// I keep all usernames, passwords etc here so I can reuse them

// Different users for testing
export const USERS = {
  STANDARD: {
    username: 'standard_user',
    password: 'secret_sauce'
  },
  LOCKED: {
    username: 'locked_out_user',
    password: 'secret_sauce'
  },
  PROBLEM: {
    username: 'problem_user',
    password: 'secret_sauce'
  },
  PERFORMANCE: {
    username: 'performance_glitch_user',
    password: 'secret_sauce'
  }
};

// Product names - used when adding items to cart
export const PRODUCTS = {
  BACKPACK: 'sauce-labs-backpack',
  BIKE_LIGHT: 'sauce-labs-bike-light',
  BOLT_TSHIRT: 'sauce-labs-bolt-t-shirt',
  FLEECE_JACKET: 'sauce-labs-fleece-jacket',
  ONESIE: 'sauce-labs-onesie',
  TEST_TSHIRT: 'test.allthethings()-t-shirt-(red)'
};

// Checkout form data
export const CHECKOUT_INFO = {
  VALID: {
    firstName: 'John',
    lastName: 'Doe',
    postalCode: '12345'
  },
  INVALID: {
    firstName: '',
    lastName: '',
    postalCode: ''
  }
};

// Sorting options for products
export const SORT_OPTIONS = {
  NAME_ASC: 'az',
  NAME_DESC: 'za',
  PRICE_LOW_TO_HIGH: 'lohi',
  PRICE_HIGH_TO_LOW: 'hilo'
};

// Error messages that appear on website
export const ERROR_MESSAGES = {
  LOCKED_USER: 'Epic sadface: Sorry, this user has been locked out.',
  INVALID_CREDENTIALS: 'Epic sadface: Username and password do not match any user in this service',
  MISSING_USERNAME: 'Epic sadface: Username is required',
  MISSING_PASSWORD: 'Epic sadface: Password is required',
  MISSING_FIRSTNAME: 'Error: First Name is required',
  MISSING_LASTNAME: 'Error: Last Name is required',
  MISSING_POSTALCODE: 'Error: Postal Code is required'
};
