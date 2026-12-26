# SauceDemo E2E Hybrid Automation Framework

A **hybrid automation framework** for the [Sauce Demo](https://www.saucedemo.com) e-commerce application, combining **Playwright Test**, **TypeScript**, the **Page Object Model (POM)** and **Data-Driven Testing**.

| Component | Role |
|---|---|
| Playwright Test | Test execution, assertions, parallel runs, retries and reporting |
| TypeScript | Strict type checking |
| Page Object Model | Keeps locators and page actions separate from tests |
| Data-Driven Testing | Keeps login test data in JSON, separate from test logic |

## Highlights

- 48 automated tests across six specification files
- Page Object Model that keeps selectors out of test cases
- Data-driven login tests using JSON test data
- Parallel execution (4 workers) with one automatic retry
- HTML and list reports
- Screenshots, videos and traces for failure diagnosis
- GitHub Actions CI

## Tech Stack

| Area | Choice |
|---|---|
| Test runner | Playwright Test (`@playwright/test`) |
| Language | TypeScript (strict mode) |
| Browser | Chromium (Desktop Chrome profile) |
| CI | GitHub Actions |



## Project Structure


.
├── .github/workflows/     # CI workflow
├── pages/                 # Page Object classes
├── tests/                 # Functional and end-to-end specs
├── test-data/             # Login credentials
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies and metadata
```

## Page Objects

| File | Responsibility |
|---|---|
| `BasePage.ts` | Shared navigation, title, click, fill and visibility helpers |
| `LoginPage.ts` | Credentials entry, submission, error message, button visibility |
| `InventoryPage.ts` | Product list, sorting, add/remove, cart and menu access |
| `PDP.ts` | Product details page: add/remove and back navigation |
| `CartPage.ts` | Cart items, removal, continue shopping, checkout |
| `CheckoutPage.ts` | Customer details, validation, totals, cancel, completion |
| `MenuPage.ts` | Open/close, logout, reset, All Items, About link |

## Test Coverage

| Area | Tests | What is verified |
|---|---:|---|
| Login | 7 | Valid and invalid credentials, locked user, empty fields, page visibility |
| Inventory | 11 | Product display, count, names, prices, sorting, cart updates, details navigation |
| Cart | 10 | Empty and filled states, add/remove, badge count, item details, navigation |
| Checkout | 10 | Customer fields, validation, subtotal, tax, total, cancel, completion |
| Navigation | 8 | Menu, logout, reset state, About link, cart and back-to-products navigation |
| End-to-End | 2 | Full checkout journey and continue-shopping journey |
| **Total** | **48** | |

## Data-Driven Testing

Login test data is kept separate from test logic, in `test-data/loginUsers-data.json`.

| Data profile | Scenario |
|---|---|
| Valid user | Successful login |
| Locked-out user | Access is blocked with an error |
| Invalid user | Login is rejected with an error |

How it works:

1. User profiles are defined in the JSON file.
2. Login tests import the file (JSON imports are enabled in `tsconfig.json`).
3. Tests pass the values to `LoginPage`, which performs the actions.

Credentials can be updated in one place without changing the test steps. The data-driven approach currently applies to the login tests; some other specs still use hard-coded credentials.

## Configuration

Settings in `playwright.config.ts`:

- Base URL `https://www.saucedemo.com`, tests in `tests/`
- Chromium (Desktop Chrome), headed mode
- Fully parallel with 4 workers, 1 retry
- List and HTML reporters (`playwright-report/`)
- Screenshots on failure, video retained on failure, trace on first retry

## Continuous Integration

GitHub Actions runs on pushes and pull requests to `main` or `master`. It checks out the code, sets up Node LTS, runs `npm ci`, installs Playwright with system dependencies, runs the tests and uploads the report as an artifact for 30 days.

