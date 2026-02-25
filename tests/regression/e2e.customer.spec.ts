/**
 * REGRESSION — CUSTOMER MODULE
 * Excel: Customer Module Sheet
 * TC_CUST_001 to TC_CUST_008
 */

import { test, expect } from "../../fixtures/auth.fixture.js";
import CustomerPage from "../../page-objects/nop.customer.page.js";
import { CUSTOMER } from "../../test-data/users.js";
import { log } from "../../helpers/logger.js";

test.describe("👥 Regression — Customer Module", () => {

  // TC_CUST_001 | Positive | High
  // Expected: Customer list page khule, Table mein customers dikhein
  test("TC_CUST_001: Customer list page load honi chahiye", async ({ page }, testInfo) => {
    const { nopWeb }     = testInfo.project.use as any;
    const customerPage   = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await expect(customerPage.customerTable).toBeVisible();
    log("info", "✅ TC_CUST_001 passed");
  });

  // TC_CUST_002 | Positive | High
  // Test Data: First Name: John
  // Expected: Sirf matching customers dikhein
  test("TC_CUST_002: First name se search kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.searchByFirstName(CUSTOMER.firstName);

    const noData = await customerPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_CUST_002 passed");
  });

  // TC_CUST_003 | Positive | High
  // Test Data: Last Name: Smith
  // Expected: Sirf matching customers dikhein
  test("TC_CUST_003: Last name se search kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.searchByLastName(CUSTOMER.lastName);

    const noData = await customerPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_CUST_003 passed");
  });

  // TC_CUST_004 | Positive | High
  // Test Data: Email: john@example.com
  // Expected: Matching customer dikhe
  test("TC_CUST_004: Email se search kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.searchByEmail(CUSTOMER.email);

    const noData = await customerPage.isNoDataVisible();
    expect(noData).toBeFalsy();
    log("info", "✅ TC_CUST_004 passed");
  });

  // TC_CUST_005 | Negative | Medium
  // Test Data: First Name: xyzabc999
  // Expected: 'No data available in table' message aaye
  test("TC_CUST_005: Non-existing customer par no data message aana chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.searchByFirstName(CUSTOMER.invalidName);

    const noData = await customerPage.isNoDataVisible();
    expect(noData).toBeTruthy();
    log("info", "✅ TC_CUST_005 passed");
  });

  // TC_CUST_006 | Positive | High
  // Expected: Customer detail/edit page khule
  test("TC_CUST_006: Customer edit page khulni chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.openFirstCustomer();
    await expect(page).toHaveURL(/\/Admin\/Customer\/Edit\//);
    log("info", "✅ TC_CUST_006 passed");
  });

  // TC_CUST_007 | Positive | High
  // Test Data: Email: test@new.com, Pass: Test@123, Role: Registered
  // Expected: Customer save ho jaye, List mein nazar aaye
  test("TC_CUST_007: New customer add hona chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.addNewCustomer(CUSTOMER.newEmail, CUSTOMER.newPassword);
    await expect(customerPage.successAlert).toBeVisible({ timeout: 10_000 });
    log("info", "✅ TC_CUST_007 passed");
  });

  // TC_CUST_008 | Positive | Medium
  // Test Data: Role: Registered
  // Expected: Sirf selected role ke customers dikhein
  test("TC_CUST_008: Role filter kaam karna chahiye", async ({ page }, testInfo) => {
    const { nopWeb }   = testInfo.project.use as any;
    const customerPage = new CustomerPage(page);

    await customerPage.goToCustomerList(nopWeb);
    await customerPage.filterByRole(CUSTOMER.role);

    await expect(customerPage.customerTable).toBeVisible();
    log("info", "✅ TC_CUST_008 passed");
  });

});