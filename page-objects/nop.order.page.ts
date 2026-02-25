/**
 * ORDER PAGE
 * TC_ORD_001 to TC_ORD_006
 * URL: /Admin/Order/List
 */

import { expect, type Page } from "@playwright/test";
import BasePage from "./base-page.js";
import { log } from "../helpers/logger.js";

export default class OrderPage extends BasePage {

  constructor(page: Page) { super(page); }

  // ── Elements ──────────────────────────────
  get orderIdInput()    { return this.page.locator("#StartOrderId"); }
  get statusDropdown()  { return this.page.locator("#OrderStatusId"); }
  get startDateInput()  { return this.page.locator("#StartDate"); }
  get endDateInput()    { return this.page.locator("#EndDate"); }
  get searchButton()    { return this.page.locator("#search-orders"); }
  get ordersTable()     { return this.page.locator("#orders-grid"); }
  get noDataRow()       { return this.page.getByText("No data available in table"); }
  get firstViewBtn()    { return this.page.locator("#orders-grid tbody tr:first-child a").filter({ hasText: "View" }); }

  // ── Actions ───────────────────────────────

  /** TC_ORD_001 */
  async goToOrderList(baseUrl: string): Promise<void> {
    log("info", "TC_ORD_001 — Orders list page");
    await this.navigateTo(`${baseUrl}/Admin/Order/List`);
    await expect(this.ordersTable).toBeVisible({ timeout: 10_000 });
  }

  /** TC_ORD_002 */
  async searchByOrderId(id: string): Promise<void> {
    log("info", `TC_ORD_002 — Search order #${id}`);
    await this.typeInfo(this.orderIdInput, id);
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_ORD_003 */
  async filterByStatus(status: string): Promise<void> {
    log("info", `TC_ORD_003 — Filter by status: ${status}`);
    await this.statusDropdown.selectOption({ label: status });
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_ORD_004 */
  async filterByDateRange(startDate: string, endDate: string): Promise<void> {
    log("info", `TC_ORD_004 — Filter by date: ${startDate} to ${endDate}`);
    await this.typeInfo(this.startDateInput, startDate);
    await this.typeInfo(this.endDateInput, endDate);
    await this.click(this.searchButton);
    await this.page.waitForTimeout(1_500);
  }

  /** TC_ORD_005 */
  async openFirstOrder(): Promise<void> {
    log("info", "TC_ORD_005 — Open first order");
    await this.click(this.firstViewBtn);
  }

  async isNoDataVisible(): Promise<boolean> {
    return await this.noDataRow.isVisible();
  }
}