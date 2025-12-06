// ============================================
// COMPONENT TESTS for React Components
// ============================================
// Component tests render components and test their behavior

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { Button } from './Button';

describe('Button Component', () => {

    // TEST 1: Rendering
    it('should render button with correct label', () => {
        // Render the component
        render(<Button label="Click Me" />);

        // Find the button by its text
        const button = screen.getByRole('button', { name: 'Click Me' });

        // Assert it exists in the document
        expect(button).toBeInTheDocument();
    });

    // TEST 2: Initial State
    it('should show initial click count as 0', () => {
        render(<Button label="Test" />);

        // Check if the text "You clicked 0 times!" is displayed
        expect(screen.getByText('You clicked 0 times!')).toBeInTheDocument();
    });

    // TEST 3: User Interaction
    it('should increment counter when clicked', async () => {
        render(<Button label="Click Me" />);

        const button = screen.getByRole('button');

        // Click the button
        await userEvent.click(button);
        expect(screen.getByText('You clicked 1 times!')).toBeInTheDocument();

        // Click again
        await userEvent.click(button);
        expect(screen.getByText('You clicked 2 times!')).toBeInTheDocument();
    });

    // TEST 4: Props and Callbacks
    it('should call onClick callback when clicked', async () => {
        // Create a mock function to track if it was called
        const handleClick = vi.fn();

        render(<Button label="Test" onClick={handleClick} />);

        const button = screen.getByRole('button');
        await userEvent.click(button);

        // Assert the callback was called
        expect(handleClick).toHaveBeenCalledTimes(1);
    });

    // TEST 5: Disabled State
    it('should not increment counter when disabled', async () => {
        const handleClick = vi.fn();

        render(<Button label="Test" onClick={handleClick} disabled={true} />);

        const button = screen.getByRole('button');

        // Try to click disabled button
        await userEvent.click(button);

        // Counter should still be 0
        expect(screen.getByText('You clicked 0 times!')).toBeInTheDocument();
        // Callback should not be called
        expect(handleClick).not.toHaveBeenCalled();
    });

    // TEST 6: Accessibility
    it('should have disabled attribute when disabled prop is true', () => {
        render(<Button label="Test" disabled={true} />);

        const button = screen.getByRole('button');
        expect(button).toBeDisabled();
    });
});
