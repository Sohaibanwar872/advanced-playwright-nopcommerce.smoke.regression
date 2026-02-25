/**
 * BASE PAGE — Har page ka baap
 * Common actions: navigateTo, click, typeInfo
 * Baki saare pages isse extend karte hain
 */

import { expect, type Locator, type Page } from "@playwright/test";
import { log } from "../helpers/logger.js";

export default class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string): Promise<void> {
    log("info", `Navigating to: ${url}`);
    await this.page.goto(url);
  }

  async click(ele: Locator): Promise<void> {
    try {
      await expect(ele).toBeVisible({ timeout: 10_000 });
      await ele.click();
    } catch (error) {
      log("error", `Click failed: ${ele.toString()} | ${error}`);
      throw error;
    }
  }

  async typeInfo(ele: Locator, text: string): Promise<void> {
    try {
      await expect(ele).toBeVisible({ timeout: 10_000 });
      await ele.fill(text);
    } catch (error) {
      log("error", `Type failed: ${ele.toString()} | ${error}`);
      throw error;
    }
  }
}