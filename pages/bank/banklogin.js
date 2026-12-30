import { expect } from '@playwright/test';

export class BankLoginPage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
    this.email = page.getByRole('textbox', { name: /email/i });
    this.password = page.getByLabel(/password/i);
    this.loginBtn = page.getByRole('button', { name: /login/i });
    this.errorMsg = page.getByText(/invalid|incorrect|error/i);
  }

  async goto() {
    const baseUrl = process.env.BANK_BASE_URL || 'https://mini-bank.testamplify.com';
    await this.page.goto(new URL('/login', baseUrl).toString());
    await expect(this.page).toHaveURL(/login$/);
  }

  async login({ email, password }) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginBtn.click();
  }
}
