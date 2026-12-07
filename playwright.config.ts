import { defineConfig, devices } from "@playwright/test";

const e2eBasePath = (process.env.E2E_BASE_PATH ?? "").replace(/\/+$/, "");

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 1,
  reporter: [["list"], ["html", { outputFolder: "playwright-report", open: "never" }]],
  outputDir: "test-results",
  use: {
    baseURL: "http://127.0.0.1:3100",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    ...devices["Desktop Chrome"],
  },
  webServer: {
    command: "node scripts/serve-static.mjs --port 3100",
    url: `http://127.0.0.1:3100${e2eBasePath}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
