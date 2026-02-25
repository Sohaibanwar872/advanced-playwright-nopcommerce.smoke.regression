/**
 * SMOKE TESTS — "Kya app zinda hai?"
 * QA branch par push hone par chalte hain
 * 5 basic checks — 5-10 min max
 */

import { test, expect } from "../../fixtures/auth.fixture.js";
import { log } from "../../helpers/logger.js";

test.describe("🔥 SMOKE", () => {

  test("SMOKE_001: Login kaam karna chahiye", async ({ page }) => {
    await expect(page).toHaveURL(/\/admin\//);
    log("info", "✅ SMOKE_001 passed");
  });

  test("SMOKE_002: Customer list page load honi chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    await page.goto(`${nopWeb}/Admin/Customer/List`);
    await expect(page.locator("#customers-grid")).toBeVisible();
    log("info", "✅ SMOKE_002 passed");
  });

  test("SMOKE_003: Product list page load honi chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    await page.goto(`${nopWeb}/Admin/Product/List`);
    await expect(page.locator("#products-grid")).toBeVisible();
    log("info", "✅ SMOKE_003 passed");
  });

  test("SMOKE_004: Orders list page load honi chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    await page.goto(`${nopWeb}/Admin/Order/List`);
    await expect(page.locator("#orders-grid")).toBeVisible();
    log("info", "✅ SMOKE_004 passed");
  });

  test("SMOKE_005: Logout kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    await page.goto(`${nopWeb}/logout`);
    await expect(page).toHaveURL(/login/);
    log("info", "✅ SMOKE_005 passed");
  });

});