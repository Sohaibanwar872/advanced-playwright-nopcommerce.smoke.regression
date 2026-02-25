/**
 * REGRESSION — PRODUCT MODULE
 * Excel Sheet: Product Module
 * TC_PROD_001 to TC_PROD_007
 */

import { test, expect } from "../../fixtures/auth.fixture.js";
import ProductPage from "../../page-objects/nop.product.page.js";
import { PRODUCT } from "../../test-data/users.js";
import { log } from "../../helpers/logger.js";

test.describe("📦 Regression — Product Module", () => {

  // TC_PROD_001: Product list page load ho
  // Expected: Product list page khule, Products table dikhe
  test("TC_PROD_001: Product list page load honi chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const productPage = new ProductPage(page);

    await productPage.goToProductList(nopWeb);
    await expect(productPage.productTable).toBeVisible();
    log("info", "✅ TC_PROD_001 passed");
  });

  // TC_PROD_002: Product name se search
  // Test Data: Product Name: Apple
  // Expected: Matching products dikhein
  test("TC_PROD_002: Product name se search kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const productPage = new ProductPage(page);

    await productPage.goToProductList(nopWeb);
    await productPage.searchByName(PRODUCT.name);

    const noData = await productPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_PROD_002 passed");
  });

  // TC_PROD_003: Non-existing product search
  // Test Data: Name: xyznotexist
  // Expected: 'No data available' message aaye
  test("TC_PROD_003: Non-existing product par no data message aana chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const productPage = new ProductPage(page);

    await productPage.goToProductList(nopWeb);
    await productPage.searchByName(PRODUCT.invalidName);

    const noData = await productPage.isNoDataVisible();
    expect(noData).toBeTruthy();
    log("info", "✅ TC_PROD_003 passed");
  });

  // TC_PROD_004: Product detail page khule
  // Expected: Product edit/detail page khule
  test("TC_PROD_004: Product edit page khulni chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const productPage = new ProductPage(page);

    await productPage.goToProductList(nopWeb);
    await productPage.openFirstProduct();
    await expect(page).toHaveURL(/\/Admin\/Product\/Edit\//);
    log("info", "✅ TC_PROD_004 passed");
  });

  // TC_PROD_006: Product category se filter
  // Test Data: Category: Computers
  // Expected: Sirf selected category ke products dikhein
  test("TC_PROD_006: Category filter kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const productPage = new ProductPage(page);

    await productPage.goToProductList(nopWeb);
    await productPage.filterByCategory(PRODUCT.category);

    const noData = await productPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_PROD_006 passed");
  });

  // TC_PROD_007: Product manufacturer se filter
  // Test Data: Manufacturer: Apple
  // Expected: Sirf selected manufacturer ke products dikhein
  test("TC_PROD_007: Manufacturer filter kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb } = testInfo.project.use as any;
    const productPage = new ProductPage(page);

    await productPage.goToProductList(nopWeb);
    await productPage.filterByManufacturer(PRODUCT.manufacturer);

    const noData = await productPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_PROD_007 passed");
  });

});