const express = require('express');
const app = express();
const port = 3000;
const { isValidTaskText } = require('./utils/validation');

// Дозволяємо серверу приймати JSON (для POST-запитів)
app.use(express.json());
// Вказуємо серверу, де лежать наші "статичні" файли (HTML, CSS, JS для клієнта)
app.use(express.static('public'));

// "База даних" в пам'яті. Просто масив для зберігання завдань
let tasks = [
    { id: 1, text: "Вивчити CI/CD", done: false },
    { id: 2, text: "Написати E2E тест", done: false }
];
let nextTaskId = 3;

// --- Наші API Ендпоінти ---

// GET /api/tasks - Отримати список всіх завдань
app.get('/api/tasks', (req, res) => {
    res.json(tasks);
});

// POST /api/tasks - Створити нове завдання
app.post('/api/tasks', (req, res) => {
    // Проста валідація
    if (!isValidTaskText(req.body.text)) {
    return res.status(400).json({ error: 'Текст завдання не може бути порожнім' });
}

    const newTask = {
        id: nextTaskId++,
        text: req.body.text.trim(),
        done: false
    };

    tasks.push(newTask);
    res.status(201).json(newTask); // 201 = "Created"
});

// --- Запуск сервера ---

// Ми експортуємо 'app' та 'server' окремо, щоб тести могли його "слухати"
// А також запускаємо його, якщо файл запущений напряму
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Сервер запущено на http://localhost:${port}`);
    });
}

// Експортуємо app для наших API-тестів
module.exports = app;