# End-to-End E-Commerce QA & Data Analytics Portfolio

![Playwright Tests](https://github.com/spatikavarshini/automation-exercise-playwright/actions/workflows/playwright.yml/badge.svg)

An end-to-end Quality Assurance and Data Analytics project built around **Automation Exercise**, combining automated UI testing (Page Object Model + GitHub Actions CI) with backend SQL validation and Excel-based sales reporting.

---

## Project Structure

```text
automation-exercise-playwright/
├── .github/
│   └── workflows/
│       └── playwright.yml                    # Automated CI/CD test runner
├── pages/
│   └── ProductsPage.ts                       # Page Object Model (locators & actions)
├── tests/
│   └── search-and-cart.spec.ts               # Positive & negative Playwright test suite
├── sql-validation/
│   └── retail_validation_queries.sql         # Relational schema, window functions & QA audits
├── test-data-and-reports/
│   └── automation_exercise_sales_report.xlsx # Multi-tab Excel report (XLOOKUP + Pivot Table)
├── playwright.config.ts
├── package.json
└── README.md