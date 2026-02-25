/**
 * ALLURE HELPER
 * Allure report mein sundar steps dikhata hai
 *
 * Report mein aisa dikhe ga:
 * ▶ Step 1: Navigate to login page  ✅
 * ▶ Step 2: Fill email              ✅
 * ▶ Step 3: Click login button      ✅
 */

import { test } from "@playwright/test";

export async function step(name: string, fn: () => Promise<void>): Promise<void> {
  await test.step(name, fn);
}

export function tcId(id: string): void {
  test.info().annotations.push({ type: "TC_ID", description: id });
}

export function severity(level: "blocker" | "critical" | "normal" | "minor"): void {
  test.info().annotations.push({ type: "severity", description: level });
}