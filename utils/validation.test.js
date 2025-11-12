const { isValidTaskText } = require('./validation');

// describe - це група тестів
describe('Validation Utility', () => {

    // test (або it) - це окремий тест-кейс
    test('має повернути true для валідного тексту', () => {
        expect(isValidTaskText('Це валідне завдання')).toBe(true);
    });

    test('має повернути false для порожнього рядка', () => {
        expect(isValidTaskText('')).toBe(false);
    });

    test('має повернути false для рядка з пробілів', () => {
        expect(isValidTaskText('   ')).toBe(false);
    });

    test('має повернути false для null або undefined', () => {
        expect(isValidTaskText(null)).toBe(false);
        expect(isValidTaskText(undefined)).toBe(false);
    });

    test('має повернути false для не-рядка (наприклад, числа)', () => {
        expect(isValidTaskText(123)).toBe(false);
    });
});