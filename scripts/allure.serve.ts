/**
 * ALLURE SERVE SCRIPT
 *
 * Kya karta hai:
 * 1. Purani allure-results DELETE
 * 2. Purani allure-report DELETE
 * 3. Tests RUN
 * 4. Allure report GENERATE
 * 5. Browser mein AUTO OPEN
 *
 * Commands:
 *   npm run test:allure:smoke
 *   npm run test:allure:regression
 *   npm run test:allure
 */

import { execSync, spawn } from "child_process";
import * as fs from "fs";
import * as path from "path";

const ROOT        = process.cwd();
const RESULTS_DIR = path.join(ROOT, "allure-results");
const REPORT_DIR  = path.join(ROOT, "allure-report");

function deleteFolder(folderPath: string, label: string): void {
  if (fs.existsSync(folderPath)) {
    fs.rmSync(folderPath, { recursive: true, force: true });
    console.log(`🗑️  Deleted: ${label}`);
  }
}

function run(command: string): void {
  execSync(command, { stdio: "inherit" });
}

async function main(): Promise<void> {
  console.log("\n═══════════════════════════════════════");
  console.log("    NopCommerce Playwright Test Runner  ");
  console.log("═══════════════════════════════════════\n");

  // STEP 1: Purani reports delete
  console.log("🗑️  Step 1: Purani reports delete ho rahi hain...");
  deleteFolder(RESULTS_DIR, "allure-results");
  deleteFolder(REPORT_DIR,  "allure-report");
  console.log("✅ Clean!\n");

  // STEP 2: Tests run karo
  const suite = process.argv[2] || "all";
  let cmd = "npx playwright test";

  if (suite === "smoke")      cmd = "npx playwright test tests/smoke/";
  if (suite === "regression") cmd = "npx playwright test tests/regression/";

  const label = suite === "smoke" ? "🔥 Smoke"
              : suite === "regression" ? "🔁 Regression"
              : "🧪 All";

  console.log(`${label} Tests chal rahe hain...\n`);

  try {
    run(cmd);
  } catch {
    console.log("\n⚠️  Kuch tests fail hue — report generate ho rahi hai...\n");
  }

  // STEP 3: Allure report generate
  console.log("\n📊 Step 3: Report generate ho rahi hai...");
  run("npx allure generate allure-results --clean -o allure-report");
  console.log("✅ Report ready!\n");

  // STEP 4: Browser mein open
  console.log("═══════════════════════════════════════");
  console.log("  🌐 Report: http://localhost:4040      ");
  console.log("  Ctrl+C dabao band karne ke liye       ");
  console.log("═══════════════════════════════════════\n");

  const proc = spawn(
    "npx", ["allure", "open", "allure-report", "--port", "4040"],
    { stdio: "inherit", shell: true }
  );

  proc.on("error", () => {
    run("npx allure serve allure-results");
  });
}

main();