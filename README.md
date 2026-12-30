# Playwright CI/CD Smoke Tests

This repository demonstrates a GitHub Actions workflow that validates Playwright test discovery, runs API tests, and executes browser-based smoke tests across Chromium, Firefox, WebKit, and Microsoft Edge.

## What the pipeline does

1. Runs on pushes to `main`, pull requests, and manual dispatch.
2. Installs dependencies with `npm ci`.
3. Lists discovered tests to catch configuration and discovery problems early.
4. Runs the API test suite once.
5. Runs the bank and shop UI smoke tests across four browser projects.
6. Uploads the HTML report and test artifacts, including traces and videos when generated.

## Test account configuration

Test account credentials are read from environment variables. Do not store usernames, passwords, or other secrets in source files, test fixtures, or workflow YAML.

### Local execution

Set the variables in your terminal before running the bank smoke test:

```bash
export BANK_TEST_EMAIL="your-bank-test-account-email"
export BANK_TEST_PASSWORD="your-bank-test-account-password"
export BANK_BASE_URL="https://mini-bank.testamplify.com"
export SHOP_BASE_URL="https://mini-shop.testamplify.com"

npx playwright test tests/cross-browser-testing/bank-smokeTest.spec.js
```

If you run the checkout page object, also set:

```bash
export SHOP_TEST_EMAIL="your-shop-test-account-email"
export SHOP_TEST_PASSWORD="your-shop-test-account-password"
```

### GitHub Actions

In the repository, open **Settings → Secrets and variables → Actions** and add these repository secrets:

- `BANK_TEST_EMAIL`
- `BANK_TEST_PASSWORD`
- `SHOP_TEST_EMAIL`
- `SHOP_TEST_PASSWORD`

The workflow passes these values to Playwright as environment variables. Keep the values in GitHub Secrets; never paste them into a workflow file or commit them.

The base URLs are not secrets. They can be overridden under **Settings → Secrets and variables → Actions → Variables** by adding:

- `BANK_BASE_URL`
- `SHOP_BASE_URL`

If those variables are not set, the page objects use the public demo application URLs configured in the code.

**Security note:** Credentials previously committed to a public repository should be treated as exposed. Reset or rotate them in the service that issued the test accounts if they are still active, and update the corresponding GitHub Secrets. Removing a credential from the latest version of a file does not remove it from earlier Git history.

## Running tests locally

```bash
npm ci
npx playwright install
npx playwright test --list
npx playwright test tests/api --project=api
npx playwright test tests/cross-browser-testing/bank-smokeTest.spec.js
```

The API tests use the dedicated `api` project. The browser projects exclude the API folder so those tests are not repeated once per browser.

## Project layout

- `tests/api/` — API tests using Playwright's request fixture.
- `tests/cross-browser-testing/` — UI smoke tests executed across the configured browsers.
- `pages/` — page objects.
- `test-data/` — non-secret test data and environment-based account access.

## Test artifacts

The workflow uploads the HTML report and test-results directory even when a test step fails. Use the report and traces to identify the failing test and browser.
