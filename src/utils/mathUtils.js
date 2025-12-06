// ============================================
// EXAMPLE 1: Simple Pure Function (Unit Test)
// ============================================

/**
 * Adds two numbers together
 * This is a pure function - same input always gives same output
 */
export function add(a, b) {
    return a + b;
}

/**
 * Multiplies two numbers
 */
export function multiply(a, b) {
    return a * b;
}

/**
 * Formats a price with currency symbol
 */
export function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

/**
 * Validates if email is in correct format
 */
export function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Filters array to only include even numbers
 */
export function getEvenNumbers(numbers) {
    return numbers.filter(num => num % 2 === 0);
}
