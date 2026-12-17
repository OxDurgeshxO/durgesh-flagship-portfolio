import { defineConfig, devices } from '@playwright/test';

const BASE_URL = 'http://127.0.0.1:3000';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    // Start in balanced mode: headless Chromium renders WebGL in software, and the animated
    // immersive background drops it to ~6 fps, slowing every action. Balanced draws one still
    // frame. console.spec.ts opts back into immersive so that path stays covered.
    storageState: {
      cookies: [],
      origins: [{ origin: BASE_URL, localStorage: [{ name: 'portfolio_performance_mode', value: 'balanced' }] }],
    },
  },
  projects: [
    {
      name: 'desktop-chrome',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'], viewport: { width: 375, height: 667 } },
    },
    ...(process.env.ALL_BROWSERS
      ? [
          {
            name: 'desktop-firefox',
            use: { ...devices['Desktop Firefox'] },
          },
          {
            name: 'desktop-safari',
            use: { ...devices['Desktop Safari'] },
          },
        ]
      : []),
  ],
  webServer: {
    command: 'npx serve@latest out -l 3000',
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
