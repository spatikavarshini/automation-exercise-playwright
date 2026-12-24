# End-to-End E-Commerce QA & Data Analytics Portfolio

![Playwright Tests](https://github.com/spatikavarshini/automation-exercise-playwright/actions/workflows/playwright.yml/badge.svg)

**[View Live Playwright HTML Test Report](https://spatikavarshini.github.io/automation-exercise-playwright/)**

An end-to-end Quality Assurance and Data Analytics project built around **Automation Exercise**, combining automated UI & API testing (Page Object Model, `storageState` auth reuse, network mocking, custom fixtures, and GitHub Actions CI with automated GitHub Pages reporting) with backend SQL validation and Excel-based sales reporting.

---

## Project Structure

```text
automation-exercise-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml                    # Automated CI/CD test runner & GitHub Pages deploy
├── fixtures/
│   └── testFixtures.ts                       # Custom Playwright fixture injections
├── pages/
│   ├── CartPage.ts                           # Cart Page Object Model
│   ├── LoginPage.ts                          # Login Page Object Model (auth flow)
│   └── ProductsPage.ts                       # Products Page Object Model (locators & actions)
├── tests/
│   ├── api/
│   │   └── products-api.spec.ts              # REST API contract assertions
│   ├── api-contract.spec.ts                  # API schema validation & negative testing (405, 400)
│   ├── auth.setup.ts                         # Global authentication setup (storageState)
│   ├── hybrid-search-validation.spec.ts      # Data-driven cross-layer API + UI validation
│   ├── network-mocking.spec.ts               # Network interception & API mocking (page.route)
│   └── search-and-cart.spec.ts               # Positive & negative Playwright UI test suite
├── sql-validation/
│   └── retail_validation_queries.sql         # Relational schema, window functions & QA audits
├── test-data-and-reports/
│   └── automation_exercise_sales_report.xlsx # Multi-tab Excel report (XLOOKUP, Pivot Table, Chart & Slicer)
├── playwright.config.ts
├── package.json
└── README.md