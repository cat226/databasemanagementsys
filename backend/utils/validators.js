// Validation utility functions

/**
 * Checks if a value is a non-empty string.
 * @param {string} value - The value to check.
 * @returns {boolean} - Returns true if the value is a non-empty string, else false.
 */
function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim() !== '';
}

/**
 * Checks if a value is a valid email address.
 * @param {string} value - The email address to validate.
 * @returns {boolean} - Returns true if the email is valid, else false.
 */
function isValidEmail(value) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(value);
}

/**
 * Checks if a value is a valid number.
 * @param {any} value - The value to check.
 * @returns {boolean} - Returns true if the value is a valid number, else false.
 */
function isValidNumber(value) {
    return typeof value === 'number' && !isNaN(value);
}

/**
 * Validates that a date is in the past.
 * @param {Date} date - The date to validate.
 * @returns {boolean} - Returns true if the date is in the past, else false.
 */
function isDateInPast(date) {
    const now = new Date();
    return date < now;
}

module.exports = {
    isNonEmptyString,
    isValidEmail,
    isValidNumber,
    isDateInPast,
};
