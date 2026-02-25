/**
 * REGRESSION — LOGIN MODULE
 * Excel: Login Module Sheet
 * TC_LOGIN_001 to TC_LOGIN_010
 */

import { test, expect } from "../../fixtures/auth.fixture.js";
import LoginPage from "../../page-objects/nop.login.page.js";
import { ADMIN } from "../../test-data/users.js";
import { log } from "../../helpers/logger.js";

test.describe("🔐 Regression — Login Module", () => {

  // TC_LOGIN_001 | Positive | High
  // Expected: Dashboard page khule, URL mein /admin/ ho
  test("TC_LOGIN_001: Valid credentials se login hona chahiye", async ({ page }) => {
    await expect(page).toHaveURL(/\/admin\//);
    await expect(page.locator(".navbar-header")).toBeVisible();
    log("info", "✅ TC_LOGIN_001 passed");
  });

  // TC_LOGIN_002 | Negative | High
  // Test Data: Email: wrong@abc.com, Pass: admin
  // Expected: 'Login was unsuccessful' error
  test("TC_LOGIN_002: Invalid email se login nahi hona chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.typeInfo(loginPage.emailInput, ADMIN.wrongEmail);
    await loginPage.typeInfo(loginPage.passwordInput, ADMIN.password);
    await loginPage.click(loginPage.loginButton);

    await expect(loginPage.errorMessage).toBeVisible();
    log("info", "✅ TC_LOGIN_002 passed");
  });

  // TC_LOGIN_003 | Negative | High
  // Test Data: Email: admin@yourstore.com, Pass: wrongpass123
  // Expected: 'Login was unsuccessful' error
  test("TC_LOGIN_003: Invalid password se login nahi hona chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.typeInfo(loginPage.emailInput, ADMIN.email);
    await loginPage.typeInfo(loginPage.passwordInput, ADMIN.wrongPass);
    await loginPage.click(loginPage.loginButton);

    await expect(loginPage.errorMessage).toBeVisible();
    log("info", "✅ TC_LOGIN_003 passed");
  });

  // TC_LOGIN_004 | Negative | Medium
  // Test Data: Email: (empty), Pass: admin
  // Expected: Validation error aaye
  test("TC_LOGIN_004: Empty email se validation error aani chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.typeInfo(loginPage.passwordInput, ADMIN.password);
    await loginPage.click(loginPage.loginButton);

    await expect(loginPage.errorMessage).toBeVisible();
    log("info", "✅ TC_LOGIN_004 passed");
  });

  // TC_LOGIN_005 | Negative | Medium
  // Test Data: Email: admin@yourstore.com, Pass: (empty)
  // Expected: Validation error aaye
  test("TC_LOGIN_005: Empty password se validation error aani chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.typeInfo(loginPage.emailInput, ADMIN.email);
    await loginPage.click(loginPage.loginButton);

    await expect(loginPage.errorMessage).toBeVisible();
    log("info", "✅ TC_LOGIN_005 passed");
  });

  // TC_LOGIN_006 | Negative | Medium
  // Test Data: Email: (empty), Pass: (empty)
  // Expected: Dono fields par validation errors
  test("TC_LOGIN_006: Dono fields empty se validation errors aane chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.click(loginPage.loginButton);

    await expect(loginPage.errorMessage).toBeVisible();
    log("info", "✅ TC_LOGIN_006 passed");
  });

  // TC_LOGIN_007 | Positive | High
  // Expected: Login page par redirect ho jaye
  test("TC_LOGIN_007: Logout karne par login page aani chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await expect(page).toHaveURL(/login/);
    log("info", "✅ TC_LOGIN_007 passed");
  });

  // TC_LOGIN_008 | Security | High
  // Expected: Logout ke baad dashboard na khule
  test("TC_LOGIN_008: Logout ke baad session clear hona chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await page.goto(`${nopWeb}/Admin`);
    await expect(page).toHaveURL(/login/);
    log("info", "✅ TC_LOGIN_008 passed");
  });

  // TC_LOGIN_009 | Positive | Medium
  // Expected: Remember me checkbox kaam kare
  test("TC_LOGIN_009: Remember me checkbox kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.loginWithRememberMe(nopWeb, ADMIN.email, ADMIN.password);
    await expect(page).toHaveURL(/\/admin\//);
    log("info", "✅ TC_LOGIN_009 passed");
  });

  // TC_LOGIN_010 | Positive | Medium
  // Expected: Password reset page khule
  test("TC_LOGIN_010: Forgot password link kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const loginPage  = new LoginPage(page);

    await loginPage.logout(nopWeb);
    await loginPage.click(loginPage.forgotPasswordLink);
    await expect(page).toHaveURL(/passwordrecovery/);
    log("info", "✅ TC_LOGIN_010 passed");
  });

});