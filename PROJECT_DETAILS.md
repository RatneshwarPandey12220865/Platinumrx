# QA Automation Project Details

## Project Overview
I built an automated testing framework for an e-commerce website using Playwright and TypeScript. This project demonstrates my understanding of QA fundamentals and automation testing skills.

## Technologies Used
- **Playwright** - Web automation framework for browser testing
- **TypeScript** - For writing type-safe test code
- **Node.js** - Runtime environment
- **GitHub Actions** - CI/CD pipeline for automated test execution
- **SauceDemo** - E-commerce test application
- **JSONPlaceholder API** - For API testing practice

## What I Automated

### 1. Web Application Testing (20 test cases)
**Login Tests (6 tests)**
- Valid login verification
- Locked user handling
- Invalid credentials validation
- Empty field validations
- UI element verification

**Product Page Tests (9 tests)**
- Product listing display
- Add to cart functionality (single and multiple products)
- Product sorting (A-Z, Z-A, price low-high, high-low)
- Cart navigation
- Product details validation

**Complete Checkout Flow (5 tests)**
- End-to-end purchase with single product
- Multiple product purchase
- Remove items and checkout
- Order price calculation verification
- Continue shopping functionality

### 2. API Testing (12 test cases)
- GET requests - Fetch users, posts, comments
- POST requests - Create new resources
- PUT requests - Update entire resources
- PATCH requests - Partial updates
- DELETE requests - Remove resources
- Error handling (404 responses)
- Response time validation
- Header verification
- Query parameter testing
- Chained API calls

## Technical Implementation

### Page Object Model (POM)
I organized my code using Page Object Model design pattern that I learned from online tutorials:
- **LoginPage.ts** - Login page elements and actions
- **ProductsPage.ts** - Product browsing and cart operations
- **CartPage.ts** - Shopping cart management
- **CheckoutPage.ts** - Checkout process handling

### Test Data Management
Created centralized test data files:
- User credentials
- Product names
- Error messages
- Checkout information

### Helper Functions
Built reusable utility functions:
- Array sorting validation
- Random data generation
- Currency formatting
- Wait functions

## Key Features

✅ **Cross-Browser Testing** - Tests run on Chrome, Firefox, and Safari  
✅ **Mobile Testing** - Tests on mobile viewports  
✅ **Parallel Execution** - Multiple tests run simultaneously  
✅ **CI/CD Integration** - Automated test runs on GitHub Actions  
✅ **Test Reporting** - HTML reports with screenshots and videos on failure  
✅ **Test Categorization** - Using @smoke, @regression, @e2e, @api tags  

## Test Execution Options

```bash
# Run all tests
npm test

# Run smoke tests only (critical tests)
npm run test:smoke

# Run regression tests
npm run test:regression

# Run API tests
npm run test:api

# Run on specific browser
npm run test:chrome
npm run test:firefox
```

## CI/CD Pipeline
Set up GitHub Actions workflow that:
- Runs tests automatically on every code push
- Executes tests on pull requests
- Runs daily scheduled tests at 2 AM
- Tests across multiple browsers
- Saves test reports as artifacts
- Captures screenshots on failures

## Test Results
- Total Test Cases: 32
- Passing Rate: 100%
- Browsers Tested: Chrome, Firefox, Safari
- Average Execution Time: ~3 minutes for full suite

## Skills Demonstrated

### QA Skills
- Test case design and documentation
- Defect identification
- Test execution and reporting
- Understanding of SDLC and STLC

### Automation Skills
- Web automation using Playwright
- API testing with REST APIs
- Cross-browser testing
- Mobile testing

### Programming Skills
- TypeScript/JavaScript
- Async/await programming
- Object-Oriented Programming (POM)
- Functions and loops
- Import/export modules

### Tools & Technologies
- Git version control
- GitHub for code management
- npm package management
- VS Code IDE
- Chrome DevTools for debugging

### Testing Best Practices
- Page Object Model implementation
- Test data separation
- Descriptive test names with test IDs
- Proper assertions and validations
- Console logging for debugging
- Error handling and reporting

## Learning Resources Used
- Playwright official documentation
- YouTube tutorials on test automation
- Online blogs and articles
- StackOverflow for problem-solving
- GitHub repositories for reference

## Challenges Faced & Solutions

**Challenge 1:** Understanding async/await in TypeScript  
**Solution:** Practiced with simple examples and learned to use properly in test code

**Challenge 2:** Finding correct element selectors  
**Solution:** Used Chrome DevTools Inspector and Playwright codegen tool

**Challenge 3:** Organizing test code  
**Solution:** Learned and implemented Page Object Model pattern

**Challenge 4:** Test execution speed  
**Solution:** Enabled parallel execution in Playwright config

## Project Outcomes
- Built 32 automated test cases from scratch
- Achieved 100% test pass rate
- Implemented CI/CD pipeline successfully
- Learned TypeScript and Playwright
- Gained hands-on experience with automation best practices

## Why This Project for QA Internship?
This project directly aligns with the internship requirements:

✅ **Manual Testing Foundation** - Demonstrates understanding of test cases, test execution, and defect lifecycle  
✅ **Playwright Automation** - Hands-on experience with preferred tool  
✅ **Programming Skills** - TypeScript/JavaScript knowledge  
✅ **API Testing** - REST API automation experience  
✅ **CI/CD Knowledge** - GitHub Actions integration  
✅ **Learning Attitude** - Self-taught through online resources  
✅ **Real-world Practice** - Complete E2E testing scenarios  

## Future Enhancements
- Add visual regression testing
- Implement data-driven testing with Excel/CSV
- Add performance testing
- Learn Appium for mobile automation
- Integrate with test management tools

---

**Total Lines of Code:** ~2000 lines  
**Project Duration:** 2-3 weeks (learning + implementation)  
**GitHub Repository:** [Link to your repo]  

This project represents my practical application of QA automation concepts and demonstrates my readiness to contribute to your QA team!
