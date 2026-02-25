/**
 * LOGIN PAGE
 * TC_LOGIN_001 to TC_LOGIN_010 ke liye
 * URL: https://admin-demo.nopcommerce.com/login
 */

import { expect, type Page } from "@playwright/test";
import BasePage from "./base-page.js";
import { log } from "../helpers/logger.js";

export default class LoginPage extends BasePage {

  constructor(page: Page) { super(page); }

  // ── Elements ──────────────────────────────
  get emailInput()         { return this.page.locator("#Email"); }
  get passwordInput()      { return this.page.locator("#Password"); }
  get loginButton()        { return this.page.locator("button[type='submit']"); }
  get rememberMeCheckbox() { return this.page.locator("#RememberMe"); }
  get forgotPasswordLink() { return this.page.getByText("Forgot password?"); }
  get errorMessage()       { return this.page.locator(".validation-summary-errors"); }
  get logoutLink()         { return this.page.locator("a[href='/logout']"); }

  // ── Actions ───────────────────────────────

  /** TC_LOGIN_001: Valid login */
  async login(url: string, email: string, password: string): Promise<void> {
    log("info", `TC_LOGIN_001 — Logging in as: ${email}`);
    await this.navigateTo(`${url}/login`);
    await this.typeInfo(this.emailInput, email);
    await this.typeInfo(this.passwordInput, password);
    await this.click(this.loginButton);
    await expect(this.page).toHaveURL(/\/admin\//);
    log("info", "✅ Login successful");
  }

  /** TC_LOGIN_007: Logout */
  async logout(): Promise<void> {
    log("info", "TC_LOGIN_007 — Logging out");
    await this.click(this.logoutLink);
    await expect(this.page).toHaveURL(/login/);
    log("info", "✅ Logout successful");
  }

  /** TC_LOGIN_009: Login with Remember Me */
  async loginWithRememberMe(url: string, email: string, password: string): Promise<void> {
    log("info", "TC_LOGIN_009 — Login with Remember Me");
    await this.navigateTo(`${url}/login`);
    await this.typeInfo(this.emailInput, email);
    await this.typeInfo(this.passwordInput, password);
    await this.click(this.rememberMeCheckbox);
    await this.click(this.loginButton);
    await expect(this.page).toHaveURL(/\/admin\//);
  }
}