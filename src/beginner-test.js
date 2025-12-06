// ============================================
// BEGINNER'S FIRST TEST - START HERE!
// ============================================

// Step 1: Import the testing tools
import { describe, it, expect } from 'vitest';

// Step 2: Write a simple function to test
function addNumbers(a, b) {
    return a + b;
}

// Step 3: Write a test for that function
describe('My First Test', () => {

    it('should add 2 + 3 and get 5', () => {
        // Call the function
        const result = addNumbers(2, 3);

        // Check if the result is correct
        expect(result).toBe(5);

        // If result is 5, test PASSES ✅
        // If result is NOT 5, test FAILS ❌
    });

    it('should add 10 + 20 and get 30', () => {
        const result = addNumbers(10, 20);
        expect(result).toBe(30);
    });

    // Let's make a test that will FAIL on purpose
    it('this test will FAIL to show you what happens', () => {
        const result = addNumbers(5, 5);
        expect(result).toBe(999); // Wrong! 5 + 5 = 10, not 999
        // This will show you what a failing test looks like
    });
});

// ============================================
// HOW TO RUN THIS TEST:
// ============================================
//
// Option 1 (EASIEST - Visual):
//   npm run test:ui
//   Then click on "beginner-test.js" in the browser
//
// Option 2 (Terminal):
//   npm test
//
// Option 3 (Watch mode - auto-runs when you save):
//   npm run test:watch
//
// ============================================
