# SauceDemo - Test Automation

Automated end-to-end tests for the SauceDemo application using Playwright.

---

## Overview

This repository contains automated tests covering core user flows of a demo e-commerce application.

The focus is to validate key behaviors such as authentication and navigation, using stable selectors and reproducible test scenarios.

The test suite is being extended incrementally with additional scenarios and improvements in structure and maintainability.

---

## Tech Stack

- Node.js
- Playwright
- JavaScript

---

## Test Scenarios

- Login with valid credentials  
- (planned) Login with invalid credentials  
- (planned) Add product to cart  
- (planned) Checkout flow  

---

## Project Structure

```
.
├── tests/
│   └── login.spec.js
├── playwright.config.js
├── package.json
└── README.md
```

---

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

Run in headed mode:

```bash
npx playwright test --headed
```

Run with slow motion (debugging):

```bash
npx playwright test --headed --slow-mo=1000
```

---

## Reports

Generate and open test report:

```bash
npx playwright show-report
```

---

## CI

Tests are executed automatically on each push via GitHub Actions.

---

## Notes

- Selectors are based on `data-test` attributes for stability.
- Tests are designed to be independent and reproducible.
- The structure will evolve as new scenarios are added.
