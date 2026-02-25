import { defineConfig, devices } from '@playwright/test';
import * as dotenv from "dotenv";
dotenv.config();

//← YE ADD KARO — TypeScript ko batao ke nopWeb exist karta hai
declare module "@playwright/test" {
  interface PlaywrightTestOptions {
    nopWeb: string;
  }
}

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  timeout:  30_000,
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter:[
    ["list"],
    ["html", { open: "never" }],
    ["allure-playwright", {
      detail:       true,
      outputFolder: "allure-results",
      suiteTitle:   true,
    }],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    headless:   true,
    screenshot: "only-on-failure",
    video:      "retain-on-failure",
  },

  /* Configure projects for major browsers */
  projects: [
    /*
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },/*
    {
      name: "QA",
      use: {
        ...devices["Desktop Chrome"],
        nopWeb: process.env.NOP_BASE_URL || "https://admin-demo.nopcommerce.com",
      },
    },
    {
      name: "Production",
      use: {
        ...devices["Desktop Chrome"],
        nopWeb: process.env.NOP_BASE_URL || "https://admin-demo.nopcommerce.com",
      },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
