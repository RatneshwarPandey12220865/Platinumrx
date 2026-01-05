// Helper functions that I use in my tests
// These are reusable functions

// Function to generate random user data for testing
export function generateRandomUser() {
  let timestamp = Date.now();
  return {
    firstName: `Test${timestamp}`,
    lastName: `User${timestamp}`,
    email: `test${timestamp}@example.com`,
    postalCode: Math.floor(10000 + Math.random() * 90000).toString()
  };
}

// Wait function - makes test wait for some time
export async function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Format number as currency
export function formatCurrency(value: number) {
  return `$${value.toFixed(2)}`;
}

// Check if array is sorted in ascending order (small to big)
export function isAscending(arr: any[]) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false; // not sorted
    }
  }
  return true; // sorted correctly
}

// Check if array is sorted in descending order (big to small)
export function isDescending(arr: any[]) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < arr[i + 1]) {
      return false;
    }
  }
  return true;
}

// Get test execution details
export function getTestMetadata() {
  return {
    executionTime: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'test',
    browser: process.env.BROWSER || 'chromium'
  };
}
