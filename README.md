# 🚀 E-Commerce QA Automation Testing Project

[![Playwright Tests](https://github.com/yourusername/ecommerce-qa-automation/actions/workflows/playwright.yml/badge.svg)](https://github.com/yourusername/ecommerce-qa-automation/actions/workflows/playwright.yml)

**A Student Learning Project for QA Automation**

Hi! I'm learning QA automation testing and built this project to practice my skills with **Playwright** and **TypeScript**. This is my hands-on project where I automated testing for an e-commerce website to understand how real-world QA works.

## 📖 About This Project

This project is my journey into QA automation. I watched YouTube tutorials, read documentation, and practiced by creating automated tests for an e-commerce application. The project covers:

- ✅ Login and logout functionality
- ✅ Product browsing and filtering
- ✅ Shopping cart operations
- ✅ Complete checkout process
- ✅ API testing basics

I used the **Page Object Model** design pattern that I learned from online tutorials to make my tests more organized and reusable.

## 🎯 What I Learned

Through this project, I gained practical experience in:

1. **Web Automation** - Using Playwright to automate browser interactions
2. **TypeScript** - Writing type-safe code for better reliability
3. **Test Organization** - Structuring tests using Page Object Model
4. **API Testing** - Testing REST APIs with GET, POST, PUT, DELETE requests
5. **Cross-Browser Testing** - Running same tests on Chrome, Firefox, Safari
6. **CI/CD** - Setting up automated test execution with GitHub Actions
7. **Test Reporting** - Generating HTML reports with screenshots and videos

## 💻 Technologies Used

| Technology | Why I Used It |
|------------|---------------|
| **Playwright** | Modern automation framework, easy to learn |
| **TypeScript** | Learned type safety and better code completion |
| **Node.js** | Runtime for JavaScript/TypeScript |
| **GitHub Actions** | Free CI/CD for running tests automatically |

## 📁 My Project Structure

Here's how I organized my project files:

```
my-qa-automation-project/
│
├── .github/workflows/        # CI/CD automation
│   └── playwright.yml
│
├── pages/                    # Page Object files (learned this pattern!)
│   ├── LoginPage.ts         # Login page actions
│   ├── ProductsPage.ts      # Products page actions
│   ├── CartPage.ts          # Cart page actions
│   └── CheckoutPage.ts      # Checkout actions
│
├── tests/                    # All my test cases
│   ├── e2e/                 # Website testing
│   │   ├── login.spec.ts    # 6 login tests
│   │   ├── products.spec.ts # 9 product tests
│   │   └── checkout.spec.ts # 5 checkout tests
│   │
│   └── api/                 # API testing
│       └── api.spec.ts      # 12 API tests
│
├── utils/                    # Helper code
│   ├── testData.ts          # Test usernames, passwords etc.
│   └── helpers.ts           # Reusable functions
│
├── playwright.config.ts      # Playwright settings
├── package.json             # Project dependencies
└── README.md               # This file!
```

## 📊 What I Tested (32 Test Cases Total)

### 🔐 Login Tests (6 tests)
1. ✅ Login with valid username & password
2. ✅ Login with locked user (should fail)
3. ✅ Login with wrong credentials
4. ✅ Login with empty username field
5. ✅ Login with empty password field
6. ✅ Check if all login elements are visible

### 🛍️ Products Page Tests (9 tests)
7. ✅ Verify all 6 products display
8. ✅ Add single product to cart
9. ✅ Add multiple products (3 items)
10. ✅ Sort products A to Z
11. ✅ Sort products Z to A
12. ✅ Sort by price (low to high)
13. ✅ Sort by price (high to low)
14. ✅ Navigate to cart page
15. ✅ Verify product details shown

### 🛒 Checkout Tests (5 tests)
16. ✅ Complete purchase with 1 product
17. ✅ Complete purchase with 3 products
18. ✅ Remove item from cart and checkout
19. ✅ Verify order price calculation
20. ✅ Continue shopping from cart

### 🔌 API Tests (12 tests)
21. ✅ GET all users
22. ✅ GET single user by ID
23. ✅ POST create new post
24. ✅ PUT update post
25. ✅ PATCH partially update post
26. ✅ DELETE post
27. ✅ Check API response time
28. ✅ Verify response headers
29. ✅ GET with query parameters
30. ✅ Handle 404 error
31. ✅ Validate data types in response
32. ✅ Chain multiple API calls

---

## ⚙️ Setup Instructions

### What You Need
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **Git** - [Download here](https://git-scm.com/)
- Any code editor (I use VS Code)

### Installation Steps

**Step 1:** Clone my repository
```bash
git clone https://github.com/yourusername/ecommerce-qa-automation.git
cd ecommerce-qa-automation
```

**Step 2:** Install dependencies
```bash
npm install
```

**Step 3:** Install Playwright browsers
```bash
npx playwright install
```

That's it! You're ready to run tests.

---

## 🚀 How to Run Tests

### Run all tests
```bash
npm test
```

### Run with browser visible (headed mode)
```bash
npm run test:headed
```

### Run in debug mode
```bash
npm run test:debug
```

### Run specific test types
```bash
# Only smoke tests (important tests)
npm run test:smoke

# Only regression tests
npm run test:regression

# Only API tests
npm run test:api
```

### Run by browser
```bash
npm run test:chrome    # Chrome only
npm run test:firefox   # Firefox only
npm run test:safari    # Safari only
```

### Run single test file
```bash
# Run only login tests
npx playwright test tests/e2e/login.spec.ts

# Run only API tests
npx playwright test tests/api/api.spec.ts
```

---

## 📈 Test Reports

After running tests, view the HTML report:

```bash
npm run report
```

The report shows:
- ✅ Which tests passed/failed
- ⏱️ How long each test took
- 📸 Screenshots when tests fail
- 🎥 Video recordings of failed tests
- 📝 Step by step what happened

---

## 🤖 CI/CD - Automated Testing

I set up **GitHub Actions** to automatically run my tests:

- ✅ Runs on every code push
- ✅ Runs on pull requests
- ✅ Runs daily at 2 AM automatically
- ✅ Tests on multiple browsers
- ✅ Saves test reports
- ✅ Saves screenshots if tests fail

You can see test results in the "Actions" tab on GitHub.

---

## 💡 Key Concepts I Learned

### 1. Page Object Model (POM)
I learned to separate test code from page elements. Each page has its own class file:
- `LoginPage.ts` - all login related stuff
- `ProductsPage.ts` - product page elements
- `CartPage.ts` - cart operations
- `CheckoutPage.ts` - checkout flow

This makes tests easier to maintain!

### 2. Test Data Management
I keep all test data in one place (`utils/testData.ts`):
- Usernames and passwords
- Product names
- Error messages

This way if something changes, I update it in one place only.

### 3. Reusable Functions
Created helper functions (`utils/helpers.ts`) for common tasks:
- Check if array is sorted
- Format prices
- Generate random test data

### 4. Test Organization
I use tags to categorize tests:
- `@smoke` - Most important tests (must pass!)
- `@regression` - All functionality tests
- `@e2e` - Complete user journey tests
- `@api` - Backend API tests

### 5. TypeScript Basics
Learned to use:
- `let` and `const` for variables
- `async/await` for waiting
- `for` loops for iterations
- Functions with parameters
- Import/export between files

---

## 🎓 Resources I Used to Learn

- [Playwright Documentation](https://playwright.dev/docs/intro) - Official docs
- [YouTube Tutorials](https://youtube.com) - Watched many automation testing videos
- [Stack Overflow](https://stackoverflow.com) - For solving errors
- Online blogs and articles about QA automation

---

## 📝 Code Examples from My Project

### Example 1: Simple Login Test
```typescript
// Test if login works with correct details
test('Login with valid credentials', async ({ page }) => {
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
  
  // Check if we reached products page
  await expect(page).toHaveURL(/.*inventory.html/);
});
```

### Example 2: Add Product to Cart
```typescript
// Test adding product
test('Add product to cart', async ({ page }) => {
  await productsPage.addProductToCart('sauce-labs-backpack');
  let cartCount = await productsPage.getCartCount();
  expect(cartCount).toBe('1');
});
```

### Example 3: API Testing
```typescript
// Test API GET request
test('Fetch users from API', async ({ request }) => {
  let response = await request.get('https://jsonplaceholder.typicode.com/users');
  expect(response.status()).toBe(200);
  
  let users = await response.json();
  console.log('Got', users.length, 'users');
});
```

---

## 🐛 Challenges I Faced & How I Solved Them

### Challenge 1: Understanding Async/Await
**Problem:** Tests were failing because code wasn't waiting for page to load  
**Solution:** Learned to use `async/await` properly for all page interactions

### Challenge 2: Finding Right Selectors
**Problem:** Couldn't find correct CSS selectors for elements  
**Solution:** Used Chrome DevTools Inspector to find element selectors

### Challenge 3: Test Data Management
**Problem:** Hard-coding test data in each test file  
**Solution:** Created `testData.ts` file to store all data centrally

### Challenge 4: Tests Running Too Slow
**Problem:** Tests took long time to complete  
**Solution:** Enabled parallel execution in `playwright.config.ts`

---

## 🎯 Skills Demonstrated in This Project

✅ **Manual Testing Knowledge**
- Test case creation and execution
- Bug identification and reporting
- Test documentation

✅ **Automation Skills**
- Web automation with Playwright
- API testing
- Cross-browser testing
- Mobile testing

✅ **Programming**
- TypeScript/JavaScript basics
- Object-Oriented Programming (POM pattern)
- Async programming
- Data structures (arrays, objects)

✅ **Tools & Technologies**
- Git version control
- GitHub for code hosting
- GitHub Actions for CI/CD
- VS Code for development
- npm package management

✅ **Testing Best Practices**
- Test organization and structure
- Descriptive test names
- Console logging for debugging
- Proper assertions

---

## 🚀 Future Improvements I Want to Make

- [ ] Add visual regression testing
- [ ] Test on more browsers
- [ ] Add performance testing
- [ ] Create more API tests
- [ ] Add database testing
- [ ] Learn and add mobile app testing (Appium)
- [ ] Add test data using Excel/CSV files
- [ ] Integrate with test management tools

---

## 📧 Contact

**Your Name**  
📧 Email: your.email@example.com  
💼 LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourprofile)  
🔗 GitHub: [@yourusername](https://github.com/yourusername)

---

## 🙏 Acknowledgments

Big thanks to:
- Playwright team for amazing documentation
- YouTube creators who make free tutorials
- StackOverflow community for helping with errors
- SauceDemo for providing free test website
- Everyone who shared knowledge online

---

## 📚 Why This Project for QA Internship?

This project demonstrates my:

1. ✅ **Understanding of QA fundamentals** - test cases, defect lifecycle, STLC
2. ✅ **Hands-on automation skills** - Playwright web automation
3. ✅ **Programming knowledge** - TypeScript/JavaScript
4. ✅ **API testing experience** - REST APIs (GET, POST, PUT, DELETE)
5. ✅ **CI/CD knowledge** - GitHub Actions integration
6. ✅ **Best practices** - Page Object Model, test organization
7. ✅ **Self-learning ability** - Built project by learning from online resources
8. ✅ **Attention to detail** - Comprehensive test coverage

I'm eager to learn more and contribute to your QA team! 🎯

---

**⭐ If you like my project, please give it a star!**

---

*Last Updated: January 2026*  
*Created as a learning project for QA Automation internship application*
