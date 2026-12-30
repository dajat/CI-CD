# 🚀 CI/CD Smoke Test with GitHub Actions

This repository demonstrates how to configure a **GitHub Actions** pipeline to run automated smoke tests after each build or deployment.

## 🎯 Purpose

Smoke tests are lightweight checks that verify critical functionality and ensure the application is stable before proceeding to further stages (e.g., integration, staging, or production).

## ⚙️ How It Works

1. **Pipeline Trigger**
   - Runs on `push` or `pull_request` events.
2. **Build & Setup**
   - Install dependencies.
   - Build the application (if required).
3. **Smoke Test Execution**
   - Run a small, fast test suite.
   - Validate core endpoints, services, or startup behavior.
4. **Fail Fast**
   - Pipeline fails immediately if smoke tests fail.
   - Prevents broken builds from progressing.

## 🔐 Test Account Configuration

Test account credentials are read from environment variables. Do not store usernames, passwords, or other secrets in source files, test fixtures, or workflow YAML.

### Local execution

Set the variables in your terminal before running tests:

```bash
export BANK_TEST_EMAIL="your-bank-test-account-email"
export BANK_TEST_PASSWORD="your-bank-test-account-password"
export SHOP_TEST_EMAIL="your-shop-test-account-email"
export SHOP_TEST_PASSWORD="your-shop-test-account-password"

npx playwright test
```

The bank smoke test requires the `BANK_TEST_EMAIL` and `BANK_TEST_PASSWORD` variables. The checkout page object reads the shop account variables when its checkout flow is used.

### GitHub Actions

In the repository, open **Settings → Secrets and variables → Actions** and add these repository secrets:

- `BANK_TEST_EMAIL`
- `BANK_TEST_PASSWORD`
- `SHOP_TEST_EMAIL`
- `SHOP_TEST_PASSWORD`

The workflow passes these secrets to Playwright as environment variables. Keep the values in GitHub Secrets; never paste them into a workflow file or commit them.

**Important:** Credentials previously committed to a public repository should be treated as exposed. Reset or rotate them in the service that issued the test accounts if they are still active, and update the corresponding GitHub Secrets. Removing a credential from the latest version of a file does not remove it from earlier Git history.

## ✅ Smoke Test Guidelines

- Keep tests **fast** (seconds, not minutes).
- Cover only **critical paths**.
- Avoid **external dependencies** where possible.

## 📌 Usage

1. Add your Playwright tests under the `tests/` directory.
2. Update the GitHub Actions workflow to run the appropriate test files.
3. Commit and push — the pipeline will run automatically.

## 🎯 Expected Outcome

- Pipeline passes → application is healthy.
- Pipeline fails → investigate before proceeding.
