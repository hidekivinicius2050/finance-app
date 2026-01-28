import React from 'react';
import './Button.css';

const Button = ({
    children,
    variant = 'primary',
    className = '',
    icon,
    onClick,
    type = 'button',
    fullWidth = false
}) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant} ${fullWidth ? 'btn-full' : ''} ${className}`}
            onClick={onClick}
        >
            {icon && <span className="btn-icon">{icon}</span>}
            {children}
        </button>
    );
};

export default Button;
