// Проста функція, яку ми будемо тестувати
function isValidTaskText(text) {
    if (!text || typeof text !== 'string' || text.trim() === '') {
        return false;
    }
    return true;
}

module.exports = { isValidTaskText };