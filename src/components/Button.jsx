// ============================================
// EXAMPLE 2: Simple React Component
// ============================================
// A button component that can be clicked

import { useState } from 'react';
import './Button.css';

export function Button({ label, onClick, disabled = false }) {
    const [clickCount, setClickCount] = useState(0);

    const handleClick = () => {
        setClickCount(prev => prev + 1);
        if (onClick) {
            onClick();
        }
    };

    return (
        <div className="button-container">
            <button
                onClick={handleClick}
                disabled={disabled}
                className="custom-button"
            >
                {label}
            </button>
            <p className="click-count">You clicked {clickCount} times!</p>
        </div>
    );
}
