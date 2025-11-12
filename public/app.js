// Цей JS виконується в браузері користувача

document.addEventListener('DOMContentLoaded', () => {
    const taskList = document.getElementById('task-list');
    const taskForm = document.getElementById('task-form');
    const taskInput = document.getElementById('task-input');

    // --- 1. Функція для завантаження завдань ---
    const loadTasks = async () => {
        const response = await fetch('/api/tasks');
        const tasks = await response.json();

        taskList.innerHTML = ''; // Очищуємо старий список
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.textContent = task.text;
            // Додаємо атрибут 'data-id' для E2E тестів, щоб було легше знаходити елементи
            li.setAttribute('data-id', task.id); 
            taskList.appendChild(li);
        });
    };

    // --- 2. Функція для додавання завдання ---
    const addTask = async (e) => {
        e.preventDefault(); // Зупиняємо відправку форми (перезавантаження сторінки)
        const text = taskInput.value;

        if (text === '') return;

        // Відправляємо дані на наш backend
        await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text: text })
        });

        taskInput.value = ''; // Очищуємо поле вводу
        await loadTasks(); // Оновлюємо список
    };

    // --- 3. "Вішаємо" слухачів подій ---
    taskForm.addEventListener('submit', addTask);
    loadTasks(); // Завантажуємо завдання при першому відкритті сторінки
});