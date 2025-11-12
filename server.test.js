const request = require('supertest');
const app = require('./server'); // Ми імпортуємо наш 'app' з server.js

describe('API Тести для Todo List', () => {

    test('GET /api/tasks має повернути список завдань', async () => {
        const response = await request(app).get('/api/tasks');

        expect(response.statusCode).toBe(200);
        expect(response.body).toBeInstanceOf(Array); // Очікуємо, що це масив
        // Перевіримо, що початкові завдання на місці
        expect(response.body.length).toBeGreaterThan(1);
    });

    test('POST /api/tasks має створити нове завдання', async () => {
        const newTaskText = 'Нове тестове завдання';

        const response = await request(app)
            .post('/api/tasks')
            .send({ text: newTaskText }); // Відправляємо тіло запиту (body)

        expect(response.statusCode).toBe(201); // 201 = Created
        expect(response.body.text).toBe(newTaskText); // Перевіряємо текст
        expect(response.body.id).toBeDefined(); // Перевіряємо, що ID присвоєно
    });

    test('POST /api/tasks має повернути 400, якщо текст порожній', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .send({ text: ' ' }); // Відправляємо невалідні дані

        expect(response.statusCode).toBe(400); // 400 = Bad Request
        expect(response.body.error).toBeDefined(); // Перевіряємо наявність повідомлення про помилку
    });
});