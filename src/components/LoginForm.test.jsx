// ============================================
// INTEGRATION TESTS for Complex Components
// ============================================
// Integration tests test how multiple parts work together

import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom/vitest';
import { LoginForm } from './LoginForm';

describe('LoginForm Component', () => {

    // TEST 1: Form Rendering
    it('should render all form elements', () => {
        render(<LoginForm />);

        expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument();
        expect(screen.getByLabelText('Email')).toBeInTheDocument();
        expect(screen.getByLabelText('Password')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument();
    });

    // TEST 2: Form Validation - Empty Fields
    it('should show validation errors when submitting empty form', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        const submitButton = screen.getByRole('button', { name: 'Login' });
        await user.click(submitButton);

        // Wait for error messages to appear
        expect(await screen.findByText('Email is required')).toBeInTheDocument();
        expect(await screen.findByText('Password is required')).toBeInTheDocument();
    });

    // TEST 3: Email Validation
    it('should show error for invalid email format', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        const emailInput = screen.getByLabelText('Email');
        const submitButton = screen.getByRole('button', { name: 'Login' });

        // Type invalid email
        await user.type(emailInput, 'notanemail');
        await user.click(submitButton);

        expect(await screen.findByText('Invalid email format')).toBeInTheDocument();
    });

    // TEST 4: Password Validation
    it('should show error for short password', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        const passwordInput = screen.getByLabelText('Password');
        const submitButton = screen.getByRole('button', { name: 'Login' });

        // Type short password
        await user.type(passwordInput, '123');
        await user.click(submitButton);

        expect(await screen.findByText('Password must be at least 6 characters')).toBeInTheDocument();
    });

    // TEST 5: Successful Form Submission
    it('should call onSubmit with correct data when form is valid', async () => {
        const user = userEvent.setup();
        const handleSubmit = vi.fn();

        render(<LoginForm onSubmit={handleSubmit} />);

        // Fill in valid data
        await user.type(screen.getByLabelText('Email'), 'test@example.com');
        await user.type(screen.getByLabelText('Password'), 'password123');

        // Submit form
        await user.click(screen.getByRole('button', { name: 'Login' }));

        // Wait for async submission
        await waitFor(() => {
            expect(handleSubmit).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123'
            });
        });
    });

    // TEST 6: Loading State
    it('should show loading state during submission', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        // Fill valid data
        await user.type(screen.getByLabelText('Email'), 'test@example.com');
        await user.type(screen.getByLabelText('Password'), 'password123');

        // Submit
        await user.click(screen.getByRole('button', { name: 'Login' }));

        // Button should show loading text
        expect(screen.getByRole('button', { name: 'Logging in...' })).toBeInTheDocument();
        expect(screen.getByRole('button')).toBeDisabled();
    });

    // TEST 7: Accessibility - ARIA attributes
    it('should have proper ARIA attributes for errors', async () => {
        const user = userEvent.setup();
        render(<LoginForm />);

        await user.click(screen.getByRole('button', { name: 'Login' }));

        const emailInput = screen.getByLabelText('Email');

        // Wait for validation
        await waitFor(() => {
            expect(emailInput).toHaveAttribute('aria-invalid', 'true');
            expect(emailInput).toHaveAttribute('aria-describedby', 'email-error');
        });
    });

    // TEST 8: User Flow - Complete Login Process
    it('should handle complete login flow', async () => {
        const user = userEvent.setup();
        const handleSubmit = vi.fn();

        render(<LoginForm onSubmit={handleSubmit} />);

        // Step 1: Try to submit empty form
        await user.click(screen.getByRole('button', { name: 'Login' }));
        expect(await screen.findByText('Email is required')).toBeInTheDocument();

        // Step 2: Fill email only
        await user.type(screen.getByLabelText('Email'), 'test@example.com');
        await user.click(screen.getByRole('button', { name: 'Login' }));
        expect(await screen.findByText('Password is required')).toBeInTheDocument();

        // Step 3: Fill password and submit successfully
        await user.type(screen.getByLabelText('Password'), 'password123');
        await user.click(screen.getByRole('button', { name: 'Login' }));

        await waitFor(() => {
            expect(handleSubmit).toHaveBeenCalled();
        });
    });
});
