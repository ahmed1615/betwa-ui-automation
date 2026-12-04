const { defineConfig, devices } = require('@playwright/test');

require('dotenv').config({ quiet: true });
const env = require('./config/env');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: { timeout: 5000 },
  retries: process.env.CI ? 2 : 0,
  // one test at a time, one browser
  workers: 1,
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL: env.baseURL,
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: null,
        // not allowed together with viewport: null
        deviceScaleFactor: undefined,
        launchOptions: {
          args: ['--start-maximized'],
          // slows each action down, e.g. SLOW_MO=1000 (milliseconds)
          slowMo: Number(process.env.SLOW_MO) || 0,
        },
      },
    },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
