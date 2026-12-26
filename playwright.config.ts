import { defineConfig, devices } from '@playwright/test'

/**
 * Playwright UI-тесты для React Burger.
 *
 * Перед запуском Playwright сам поднимет dev-стек командой `npm run dev`:
 *   - PostgreSQL (embedded-postgres) на :5433
 *   - REST API + WebSocket на :3001
 *   - фронтенд (Vite) на :3000
 *
 * Если приложение уже запущено на :3000, оно будет переиспользовано
 * (reuseExistingServer), и новый стек подниматься не будет.
 *
 * ВАЖНО: порты 3000/3001/5433 должны быть свободны. Если, например, порт 3001
 * занят другим процессом (Docker Desktop и т.п.), освободите его либо поменяйте
 * API_PORT и VITE_API_URL в файле `.env` и в этой команде.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    // Позволяет прогнать тесты против уже развёрнутого инстанса:
    //   PLAYWRIGHT_BASE_URL=http://localhost:3000 npx playwright test
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'ru-RU',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    // Первый запуск инициализирует кластер PostgreSQL, поэтому ждём с запасом.
    timeout: 180_000,
  },
})
