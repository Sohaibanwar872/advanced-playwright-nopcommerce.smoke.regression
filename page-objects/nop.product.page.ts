/**
 * PRODUCT PAGE
 * TC_PROD_001 to TC_PROD_007
 * URL: /Admin/Product/List
 */

import { expect, type Page } from "@playwright/test";
import BasePage from "./base-page.js";
import { log } from "../helpers/logger.js";

export default class ProductPage extends BasePage {

  constructor(page: Page) { super(page); }

  // ── Elements ──────────────────────────────
  get searchNameInput()      { return this.page.locator("#SearchProductName"); }
  get categoryDropdown()     { return this.page.locator("#SearchCategoryId"); }
  get manufacturerDropdown() { return this.page.locator("#SearchManufacturerId"); }
  get searchButton()         { return this.page.locator("#search-products"); }
  get addNewButton()         { return this.page.locator("a.btn-primary").filter({ hasText: "Add new" }); }
  get noDataRow()            { return this.page.getByText("No data available in table"); }
  get productTable()         { return this.page.locator("#products-grid"); }
  get firstEditBtn()         { return this.page.locator("#products-grid tbody tr:first-child a").filter({ hasText: "Edit" }); }
  get productNameInput()     { return this.page.locator("#Name"); }
  get productPriceInput()    { return this.page.locator("#Price"); }
  get saveButton()           { return this.page.locator("button[name='save']"); }
  get successAlert()         { return this.page.locator(".alert-success"); }

  // ── Actions ───────────────────────────────

  /** TC_PROD_001 */
  async goToProductList(baseUrl: string): Promise<void> {
    log("info", "TC_PROD_001 — Product list page");
    await this.navigateTo(`${baseUrl}/Admin/Product/List`);
    await expect(this.productTable).toBeVisible({ timeout: 10_000 });
  }

  /** TC_PROD_002 */
  async searchByName(name: string): Promise<void> {
    log("info", `TC_PROD_002 — Search product: ${name}`);
    await this.typeInfo(this.searchNameInput, name);
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_PROD_004 */
  async openFirstProduct(): Promise<void> {
    log("info", "TC_PROD_004 — Open first product");
    await this.click(this.firstEditBtn);
  }

  /** TC_PROD_005 */
  async addNewProduct(name: string, price: string): Promise<void> {
    log("info", `TC_PROD_005 — Add new product: ${name}`);
    await this.click(this.addNewButton);
    await this.typeInfo(this.productNameInput, name);
    await this.typeInfo(this.productPriceInput, price);
    await this.click(this.saveButton);
  }

  /** TC_PROD_006 */
  async filterByCategory(category: string): Promise<void> {
    log("info", `TC_PROD_006 — Filter by category: ${category}`);
    await this.categoryDropdown.selectOption({ label: category });
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_PROD_007 */
  async filterByManufacturer(manufacturer: string): Promise<void> {
    log("info", `TC_PROD_007 — Filter by manufacturer: ${manufacturer}`);
    await this.manufacturerDropdown.selectOption({ label: manufacturer });
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  async isNoDataVisible(): Promise<boolean> {
    return await this.noDataRow.isVisible();
  }
}