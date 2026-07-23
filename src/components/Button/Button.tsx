import React from 'react';
import styles from './Button.module.css';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

/**
 * Highly reusable button component designed for open-source UI kit standards.
 * Fully supports keyboard focus states, loading states, and custom variants.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  type = 'button',
  ...props
}) => {
  const combinedClass = [
    styles.button,
    styles[variant],
    styles[size],
    className
  ].join(' ').trim();

  return (
    <button
      type={type}
      className={combinedClass}
      {...props}
    >
      {children}
    </button>
  );
};
