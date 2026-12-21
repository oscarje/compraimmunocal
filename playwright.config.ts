import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  testMatch: 'browser.spec.ts',
  use: { baseURL: 'http://127.0.0.1:4322', headless: true },
  webServer: {
    command: 'npm run dev -- --port 4322',
    url: 'http://127.0.0.1:4322',
    reuseExistingServer: false,
    env: {
      PUBLIC_ANALYTICS_ENABLED: 'true',
      PUBLIC_PRIVACY_APPROVED: 'true',
      PUBLIC_GTM_ID: 'GTM-TEST123',
      PUBLIC_COMMERCIAL_AUTHORIZED: 'false',
      PUBLIC_WHATSAPP_ENABLED: 'false',
      PUBLIC_OFFICIAL_STORE_ENABLED: 'false',
    },
  },
});
