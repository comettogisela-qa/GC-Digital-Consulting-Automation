/// <reference types="node" />

import { defineConfig, devices } from '@playwright/test';

const isDemo = process.env.PLAYWRIGHT_DEMO === 'true';

export default defineConfig({
  testDir: './tests',

  /* La demo queda fuera de la regresión normal */
  testIgnore: isDemo ? undefined : '**/demo/**',

  /* Ejecución paralela */
  fullyParallel: true,

  /* Evita test.only accidental en CI */
  forbidOnly: !!process.env.CI,

  /* Reintentos solamente en CI */
  retries: process.env.CI ? 2 : 0,

  /* En CI priorizamos estabilidad */
  workers: process.env.CI ? 1 : undefined,

  /* Reporte HTML */
  reporter: [
    ['html', { open: 'never' }],
  ],

  outputDir: 'test-results',

  use: {
    /*
     * Por defecto apunta al sitio público.
     * BASE_URL permite cambiar de ambiente.
     */
    baseURL:
      process.env.BASE_URL ??
      'https://www.gcdigitalconsulting.com.ar',

    screenshot: 'only-on-failure',

    trace: process.env.CI
      ? 'on-first-retry'
      : 'retain-on-failure',

    video: 'off',

    /* Solo para la demo visual */
    launchOptions: isDemo
      ? { slowMo: 700 }
      : undefined,
  },

  projects: [
    {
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

    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
  ],
});