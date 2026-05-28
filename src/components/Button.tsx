import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({
  children,
  onClick,
  variant = 'primary',
  disabled = false,
  fullWidth = true,
  size = 'lg',
  className = '',
  type = 'button',
}: ButtonProps) {
  const base = 'font-semibold rounded-2xl transition-all duration-150 flex items-center justify-center';
  const sizeClass = size === 'lg' ? 'h-14 text-base px-6' : 'h-12 text-sm px-5';
  const widthClass = fullWidth ? 'w-full' : '';

  const variantClass = {
    primary: disabled
      ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
      : 'bg-primary text-white active:bg-primary-dark shadow-sm active:scale-[0.98]',
    secondary: disabled
      ? 'bg-gray-100 text-gray-300 cursor-not-allowed border border-gray-200'
      : 'bg-white text-primary border border-primary active:bg-indigo-50 active:scale-[0.98]',
    ghost: 'bg-transparent text-gray-500 active:bg-gray-100 active:scale-[0.98]',
  }[variant];

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${base} ${sizeClass} ${widthClass} ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}
