import React from 'react';
import './Button.module.scss';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
};

const Button: React.FC<ButtonProps> = ({ children, ...props }) => {
    return (
        <button className="button" {...props}>
            {children}
        </button>
    );
};

export default Button;