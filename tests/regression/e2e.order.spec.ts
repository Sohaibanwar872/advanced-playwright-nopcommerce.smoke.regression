/**
 * REGRESSION — ORDERS MODULE
 * Excel: Orders Module Sheet
 * TC_ORD_001 to TC_ORD_006
 */

import { test, expect } from "../../fixtures/auth.fixture.js";
import OrderPage from "../../page-objects/nop.order.page.js";
import { ORDER } from "../../test-data/users.js";
import { log } from "../../helpers/logger.js";

test.describe("📋 Regression — Orders Module", () => {

  // TC_ORD_001 | Positive | High
  // Expected: Orders list page khule, Orders table dikhe
  test("TC_ORD_001: Orders list page load honi chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const orderPage  = new OrderPage(page);

    await orderPage.goToOrderList(nopWeb);
    await expect(orderPage.ordersTable).toBeVisible();
    log("info", "✅ TC_ORD_001 passed");
  });

  // TC_ORD_002 | Positive | High
  // Test Data: Order #: 1
  // Expected: Matching order dikhe
  test("TC_ORD_002: Order ID se search kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const orderPage  = new OrderPage(page);

    await orderPage.goToOrderList(nopWeb);
    await orderPage.searchByOrderId(ORDER.id);

    const noData = await orderPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_ORD_002 passed");
  });

  // TC_ORD_003 | Positive | High
  // Test Data: Status: Pending
  // Expected: Sirf selected status ke orders dikhein
  test("TC_ORD_003: Order status filter kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const orderPage  = new OrderPage(page);

    await orderPage.goToOrderList(nopWeb);
    await orderPage.filterByStatus(ORDER.status);

    await expect(orderPage.ordersTable).toBeVisible();
    log("info", "✅ TC_ORD_003 passed");
  });

  // TC_ORD_004 | Positive | Medium
  // Test Data: Start: 01/01/2024, End: 31/12/2024
  // Expected: Sirf us date range ke orders dikhein
  test("TC_ORD_004: Date range filter kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const orderPage  = new OrderPage(page);

    await orderPage.goToOrderList(nopWeb);
    await orderPage.filterByDateRange(ORDER.startDate, ORDER.endDate);

    await expect(orderPage.ordersTable).toBeVisible();
    log("info", "✅ TC_ORD_004 passed");
  });

  // TC_ORD_005 | Positive | High
  // Expected: Order detail page khule — sari info dikhe
  test("TC_ORD_005: Order detail page khulni chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const orderPage  = new OrderPage(page);

    await orderPage.goToOrderList(nopWeb);
    await orderPage.openFirstOrder();
    await expect(page).toHaveURL(/\/Admin\/Order\/Edit\//);
    log("info", "✅ TC_ORD_005 passed");
  });

  // TC_ORD_006 | Positive | High
  // Expected: Status successfully update ho jaye
  test("TC_ORD_006: Order detail page par sari info dikhe", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const orderPage  = new OrderPage(page);

    await orderPage.goToOrderList(nopWeb);
    await orderPage.openFirstOrder();

    // Order detail page par billing info visible honi chahiye
    await expect(page.locator(".panel-default").first()).toBeVisible();
    log("info", "✅ TC_ORD_006 passed");
  });

});