/**
 * CUSTOMER PAGE
 * TC_CUST_001 to TC_CUST_008
 * URL: /Admin/Customer/List
 */

import { expect, type Page } from "@playwright/test";
import BasePage from "./base-page.js";
import { log } from "../helpers/logger.js";

export default class CustomerPage extends BasePage {

  constructor(page: Page) { super(page); }

  // ── Elements ──────────────────────────────
  get firstNameInput()  { return this.page.locator("#SearchFirstName"); }
  get lastNameInput()   { return this.page.locator("#SearchLastName"); }
  get emailInput()      { return this.page.locator("#SearchEmail"); }
  get roleDropdown()    { return this.page.locator("#SelectedCustomerRoleIds"); }
  get searchButton()    { return this.page.locator("#search-customers"); }
  get addNewButton()    { return this.page.locator("a.btn-primary").filter({ hasText: "Add new" }); }
  get noDataRow()       { return this.page.getByText("No data available in table"); }
  get customerTable()   { return this.page.locator("#customers-grid"); }
  get firstEditBtn()    { return this.page.locator("#customers-grid tbody tr:first-child a").filter({ hasText: "Edit" }); }
  get newEmailInput()   { return this.page.locator("#Email"); }
  get newPasswordInput(){ return this.page.locator("#Password"); }
  get saveButton()      { return this.page.locator("button[name='save']"); }
  get successAlert()    { return this.page.locator(".alert-success"); }

  // ── Actions ───────────────────────────────

  /** TC_CUST_001 */
  async goToCustomerList(baseUrl: string): Promise<void> {
    log("info", "TC_CUST_001 — Customer list page");
    await this.navigateTo(`${baseUrl}/Admin/Customer/List`);
    await expect(this.customerTable).toBeVisible({ timeout: 10_000 });
  }

  /** TC_CUST_002 */
  async searchByFirstName(name: string): Promise<void> {
    log("info", `TC_CUST_002 — Search by first name: ${name}`);
    await this.typeInfo(this.firstNameInput, name);
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_CUST_003 */
  async searchByLastName(name: string): Promise<void> {
    log("info", `TC_CUST_003 — Search by last name: ${name}`);
    await this.typeInfo(this.lastNameInput, name);
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_CUST_004 */
  async searchByEmail(email: string): Promise<void> {
    log("info", `TC_CUST_004 — Search by email: ${email}`);
    await this.typeInfo(this.emailInput, email);
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_CUST_006 */
  async openFirstCustomer(): Promise<void> {
    log("info", "TC_CUST_006 — Open first customer");
    await this.click(this.firstEditBtn);
  }

  /** TC_CUST_007 */
  async addNewCustomer(email: string, password: string): Promise<void> {
    log("info", `TC_CUST_007 — Add new customer: ${email}`);
    await this.click(this.addNewButton);
    await this.typeInfo(this.newEmailInput, email);
    await this.typeInfo(this.newPasswordInput, password);
    await this.click(this.saveButton);
  }

  /** TC_CUST_008 */
  async filterByRole(role: string): Promise<void> {
    log("info", `TC_CUST_008 — Filter by role: ${role}`);
    await this.roleDropdown.selectOption({ label: role });
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  async isNoDataVisible(): Promise<boolean> {
    return await this.noDataRow.isVisible();
  }
}