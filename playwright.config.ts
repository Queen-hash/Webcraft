import { defineConfig, devices } from "@playwright/test"

const isCI = Boolean(process.env.CI)
const port = 3100
const baseURL = `http://localhost:${port}`

export default defineConfig({
  testDir: "./tests/e2e",
  globalTeardown: "./tests/e2e/global-teardown.ts",
  fullyParallel: false,
  workers: 1,
  retries: isCI ? 1 : 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: process.env.GITHUB_ACTIONS
    ? [["github"], ["list"]]
    : "list",
  use: {
    baseURL,
    locale: "id-ID",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: isCI ? `npm run start -- -p ${port}` : `npm run dev -- -p ${port}`,
    url: baseURL,
    reuseExistingServer: !isCI,
    timeout: 120_000,
    env: {
      LEADS_DATA_DIR: ".data/test",
      LEADS_WEBHOOK_URL: "",
      LEADS_WEBHOOK_SECRET: "",
      RESEND_API_KEY: "",
      LEADS_FROM_EMAIL: "",
      LEADS_NOTIFY_EMAIL: "",
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
    },
  },
})
