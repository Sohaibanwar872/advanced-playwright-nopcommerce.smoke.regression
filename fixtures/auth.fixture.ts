/**
 * AUTH FIXTURE — Automatic Login + Teardown
 *
 * BEFORE TEST:  Login automatic
 * AFTER TEST:   Logout + Storage clear + Cookies clear
 *
 * Import: import { test } from "../fixtures/auth.fixture.js"
 */

import { test as base } from "@playwright/test";
import LoginPage from "../page-objects/nop.login.page.js";
import { log } from "../helpers/logger.js";

export const test = base.extend<{ autoLogin: void }>({

  autoLogin: [async ({ page }, use, testInfo) => {
    const env       = testInfo.project.use as any;
    const loginPage = new LoginPage(page);

    // ════════════════════════════════
    // BEFORE TEST — Login karo
    // ════════════════════════════════
    log("info", `━━━ START: ${testInfo.title} ━━━`);
    log("info", "FIXTURE: Login shuru...");

    await loginPage.login(
      env.nopWeb,
      process.env.NOP_USERNAME!,
      process.env.NOP_PASSWORD!,
    );

    log("info", "FIXTURE: Login done — test shuru");

    // ════════════════════════════════
    // TEST CHALTA HAI
    // ════════════════════════════════
    await use();

    // ════════════════════════════════
    // AFTER TEST — TEARDOWN
    // ════════════════════════════════
    log("info", "TEARDOWN: Shuru ho raha hai...");

    // Step 1: Logout
    try {
      const isLoggedIn = await page.locator("a[href='/logout']")
        .isVisible({ timeout: 3_000 });
      if (isLoggedIn) {
        await page.goto(`${env.nopWeb}/logout`);
        log("info", "TEARDOWN ✅ Logout complete");
      }
    } catch {
      log("warn", "TEARDOWN: Logout skip");
    }

    // Step 2: LocalStorage + SessionStorage clear
    try {
      await page.evaluate(() => {
        localStorage.clear();
        sessionStorage.clear();
      });
      log("info", "TEARDOWN ✅ Storage cleared");
    } catch {
      log("warn", "TEARDOWN: Storage clear skip");
    }

    // Step 3: Cookies clear
    try {
      await page.context().clearCookies();
      log("info", "TEARDOWN ✅ Cookies cleared");
    } catch {
      log("warn", "TEARDOWN: Cookies clear skip");
    }

    // Step 4: Result log karo
    const status   = testInfo.status;
    const duration = (testInfo.duration / 1000).toFixed(2);

    if (status === "passed")  log("info",  `✅ PASSED:  ${testInfo.title} (${duration}s)`);
    if (status === "failed")  log("error", `❌ FAILED:  ${testInfo.title} (${duration}s)`);
    if (status === "skipped") log("warn",  `⏭️ SKIPPED: ${testInfo.title}`);

    log("info", `━━━ END: ${testInfo.title} ━━━\n`);

  }, { auto: true }],

});

export { expect } from "@playwright/test";