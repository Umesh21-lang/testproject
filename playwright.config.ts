import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  /* Limits so a run can never hang */
  timeout: 30_000,                 // max 30s per test
  globalTimeout: 10 * 60_000,      // whole run stops after 10 minutes

  /* Tests share one account, so run them one at a time */
  fullyParallel: false,
  workers: 1,

  forbidOnly: !!process.env.CI,
  retries: 0,

  /* list shows live progress in Jenkins; html makes the report */
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    trace: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
  },

  projects: [
    /* Runs first, once */
    {
      name: 'login',
      testMatch: /login\.spec\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },
    /* All other specs reuse the saved login */
    {
      name: 'chromium',
      testIgnore: /login\.spec\.ts/,
      dependencies: ['login'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
      },
    },
  ],
});