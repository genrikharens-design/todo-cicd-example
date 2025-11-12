// playwright.config.js
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  // !! МИ ВИДАЛИЛИ РЯДОК 'testDir' !!
  // Це змусить Playwright шукати тести скрізь.

  // Тепер ми кажемо йоMу, які файли ІГНОРУВАТИ.
  // (Всі файли, що закінчуються на .test.js - це для Jest)
  testIgnore: '**/*.test.js',

  // Налаштування для запуску нашого веб-сервера залишаються
  webServer: {
    command: 'npm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },

  // Вказуємо, що тести мають використовувати наш сервер
  use: {
    baseURL: 'http://localhost:3000',
  },
});