'use client';

import { ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 font-bold transition-all focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-gradient-primary text-white hover:shadow-glow-primary shadow-lg',
        secondary: 'bg-gradient-secondary text-white hover:shadow-lg',
        accent: 'bg-gradient-accent text-white hover:shadow-glow-accent shadow-lg',
        outline: 'border-2 border-primary text-primary hover:bg-primary/10',
        ghost: 'bg-white/10 text-gray-200 hover:bg-white/20 border border-white/10',
        danger: 'bg-red-500/20 text-red-300 hover:bg-red-500/30 border border-red-500/50',
        success: 'bg-green-500/20 text-green-300 hover:bg-green-500/30 border border-green-500/50',
      },
      size: {
        xs: 'px-2 py-1 text-xs rounded-md',
        sm: 'px-3 py-1.5 text-sm rounded-lg',
        md: 'px-6 py-3 text-base rounded-lg',
        lg: 'px-8 py-4 text-lg rounded-xl',
        xl: 'px-10 py-5 text-xl rounded-2xl',
      },
      fullWidth: {
        true: 'w-full',
        false: 'w-auto',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  }
);

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({
  children,
  onClick,
  disabled = false,
  icon,
  variant,
  size,
  fullWidth,
  type = 'button',
}: ButtonProps) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={buttonVariants({ variant, size, fullWidth })}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
}
