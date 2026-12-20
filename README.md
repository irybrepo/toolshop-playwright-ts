# Toolshop Playwright TypeScript Framework

End-to-end and API test automation framework built with **Playwright** and **TypeScript** for [Practice Software Testing (Toolshop)](https://practicesoftwaretesting.com).<br> 
Designed around strict static typing with layered Page Object abstractions and deterministic CI execution.

<img width="1280" height="788" alt="image_d74c44c2" src="https://github.com/user-attachments/assets/84ab390f-ff57-40f7-8afb-2cdb28a39973" />

## Architecture

| Layer | Directory | Responsibility |
| :--- | :--- | :--- |
| **Page Objects** | `pages/` | Encapsulate UI locators (`data-test` and ARIA roles) alongside domain actions across base and e-commerce pages |
| **Fixtures** | `fixtures/` | Extend Playwright `test` with lazy dependency injection for page objects and API clients |
| **API & Contracts** | `api/` | Wrap `APIRequestContext` (`ProductsApiClient`) and validate runtime response schemas via TypeScript type guards (`isProductDto`) |
| **Test Suites** | `tests/` | Separate fast component checks (`tests/atomic/`) from API contract checks (`tests/api/`) and purchase flows (`tests/e2e/`) |
| **CI Pipeline** | `.github/workflows/` | Run formatting with ESLint typecheck and headless Chromium suites on every push and pull request |

## Project Structure

```text
toolshop-playwright-ts/
├── .github/workflows/
│   └── playwright.yml            # GitHub Actions CI pipeline
├── api/
│   └── ProductsApiClient.ts      # Typed API client & DTO contract guard
├── fixtures/
│   └── pages.ts                  # Custom Playwright test.extend fixtures
├── pages/
│   ├── components/
│   │   └── HeaderComponent.ts    # Reusable navigation bar component
│   ├── BasePage.ts               # Shared navigation & header composition
│   ├── HomePage.ts               # Catalog search & filter abstractions
│   ├── ProductPage.ts            # Product details & cart actions
│   ├── CartPage.ts               # Cart review & checkout trigger
│   └── CheckoutPage.ts           # Shipping address & payment confirmation
├── tests/
│   ├── api/                      # API contract validation suites
│   ├── atomic/                   # Isolated Page Object & component tests
│   └── e2e/                      # End-to-end purchase scenarios
├── eslint.config.mjs             # Flat ESLint configuration
├── playwright.config.ts          # Playwright runner & reporter settings
└── tsconfig.json                 # Strict TypeScript compiler options
```

## Quick Start

1. **Clone repository and install dependencies:**
   ```bash
   git clone https://github.com
   cd toolshop-playwright-ts
   npm ci
   npx playwright install chromium
   ```

2. **Run static quality checks:**
   ```bash
   npm run format:check
   npm run typecheck
   npm run lint
   ```

3. **Execute test suites:**
   ```bash
   npm test
   ```

## Engineering Highlights

- **Zero Raw Locators in Specs:** Test suites interact exclusively with typed page methods and custom fixtures rather than CSS or XPath selectors.
- **Runtime Contract Verification:** API responses are validated with explicit TypeScript type guards (`isProductDto`) to catch schema drift early.
- **Deterministic CI Execution:** Component and flow suites isolate external network dependencies so GitHub Actions builds remain fast and flake-free.
