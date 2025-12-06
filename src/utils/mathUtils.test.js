// ============================================
// UNIT TESTS for Pure Functions
// ============================================
// Unit tests test individual functions in isolation
// They are fast and don't depend on external systems

import { describe, it, expect } from 'vitest';
import { add, multiply, formatPrice, isValidEmail, getEvenNumbers } from './mathUtils';

// describe() groups related tests together
describe('Math Utilities', () => {

    // it() or test() defines a single test case
    it('should add two numbers correctly', () => {
        // Arrange: Set up test data
        const num1 = 5;
        const num2 = 3;

        // Act: Execute the function
        const result = add(num1, num2);

        // Assert: Check the result
        expect(result).toBe(8);
    });

    it('should add negative numbers', () => {
        expect(add(-5, -3)).toBe(-8);
        expect(add(-5, 3)).toBe(-2);
    });

    it('should multiply two numbers correctly', () => {
        expect(multiply(4, 5)).toBe(20);
        expect(multiply(0, 100)).toBe(0);
        expect(multiply(-2, 3)).toBe(-6);
    });
});

describe('Price Formatting', () => {
    it('should format price with dollar sign and 2 decimals', () => {
        expect(formatPrice(10)).toBe('$10.00');
        expect(formatPrice(9.99)).toBe('$9.99');
        expect(formatPrice(100.5)).toBe('$100.50');
    });
});

describe('Email Validation', () => {
    it('should validate correct email addresses', () => {
        expect(isValidEmail('test@example.com')).toBe(true);
        expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
    });

    it('should reject invalid email addresses', () => {
        expect(isValidEmail('notanemail')).toBe(false);
        expect(isValidEmail('@example.com')).toBe(false);
        expect(isValidEmail('test@')).toBe(false);
        expect(isValidEmail('')).toBe(false);
    });
});

describe('Array Filtering', () => {
    it('should return only even numbers', () => {
        const numbers = [1, 2, 3, 4, 5, 6];
        const result = getEvenNumbers(numbers);

        expect(result).toEqual([2, 4, 6]);
    });

    it('should return empty array when no even numbers', () => {
        expect(getEvenNumbers([1, 3, 5])).toEqual([]);
    });

    it('should handle empty array', () => {
        expect(getEvenNumbers([])).toEqual([]);
    });
});
