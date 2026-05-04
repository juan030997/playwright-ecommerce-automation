import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // Tiempo máximo por test (aumentado por slowMo)
  timeout: 120_000,

  // Ejecutar tests en paralelo para mayor velocidad
  fullyParallel: true,

  // Fallar en CI si hay tests con .only
  forbidOnly: !!process.env.CI,

  // Reintentos automáticos en CI
  retries: process.env.CI ? 2 : 0,

  // Workers paralelos
  workers: process.env.CI ? 1 : undefined,

  // Reporters: HTML visual + lista en consola
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  use: {
    // Sitio base de saucedemo
    baseURL: 'https://www.saucedemo.com',

    // Traza en el primer reintento para debug
    trace: 'on-first-retry',

    // Captura screenshot solo cuando falla
    screenshot: 'only-on-failure',

    // Video en el primer reintento
    video: 'on-first-retry',

    viewport: { width: 1280, height: 720 },
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        // Pausa de 800ms entre cada acción para visualizar mejor los tests
        launchOptions: { slowMo: 800 },
      },
    },
  ],

  outputDir: 'test-results/',
});
