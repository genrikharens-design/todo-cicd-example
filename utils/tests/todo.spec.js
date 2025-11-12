// 'test', 'expect' та 'describe' імпортуються з бібліотеки Playwright
const { test, expect, describe } = require('@playwright/test');

// Вказуємо URL нашого додатку
const APP_URL = 'http://localhost:3000';

// 'test.beforeEach' буде запускатись перед кожним 'test'
test.beforeEach(async ({ page }) => {
    // 'page' - це об'єкт, який керує вкладкою браузера
    // Переходимо на нашу сторінку
    await page.goto(APP_URL);
});

describe('E2E Тести для Todo List', () => {

    test('Має завантажити сторінку та відобразити початкові завдання', async ({ page }) => {
        // 'expect' перевіряє умови
        await expect(page).toHaveTitle(/CI\/CD Todo List/); // Перевіряємо заголовок вкладки
        await expect(page.locator('h1')).toHaveText('Мій список завдань'); // Перевіряємо заголовок <h1>

        // Чекаємо, поки з'явиться елемент списку (завдання, завантажені з API)
        const firstTask = page.locator('li[data-id="1"]');
        await expect(firstTask).toHaveText('Вивчити CI/CD');
    });

    test('Має дозволити користувачу додати нове завдання', async ({ page }) => {
        const taskInput = page.locator('#task-input');
        const addButton = page.locator('button[type="submit"]');

        const newTaskText = 'Автоматизоване E2E завдання';

        // 1. Вводимо текст у поле
        await taskInput.fill(newTaskText);
        
        // 2. Натискаємо кнопку "Додати"
        await addButton.click();

        // 3. Перевіряємо, що нове завдання з'явилося у списку.
        // Ми шукаємо LI, який містить наш текст.
        const newTaskInList = page.locator(`li:has-text("${newTaskText}")`);
        await expect(newTaskInList).toBeVisible();
    });
});