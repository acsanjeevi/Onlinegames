'use client';

import { ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion } from 'framer-motion';

const badgeVariants = cva(
  'inline-flex items-center gap-2 px-3 py-1 rounded-full font-semibold text-sm transition-all',
  {
    variants: {
      variant: {
        primary: 'bg-gradient-primary text-white shadow-glow-primary',
        secondary: 'bg-gradient-secondary text-white shadow-lg',
        accent: 'bg-gradient-accent text-white shadow-glow-accent',
        success: 'bg-green-500/20 text-green-300 border border-green-500/50',
        warning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50',
        danger: 'bg-red-500/20 text-red-300 border border-red-500/50',
        outline: 'border-2 border-primary text-primary hover:bg-primary/10',
        ghost: 'bg-white/10 text-gray-200 hover:bg-white/20',
      },
      size: {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-3 py-1',
        lg: 'text-base px-4 py-2',
      },
      animated: {
        true: '',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      animated: false,
    },
  }
);

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
}

export function Badge({
  children,
  icon,
  variant,
  size,
  animated,
  onClick,
}: BadgeProps) {
  const content = (
    <span className={badgeVariants({ variant, size, animated })}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );

  if (animated) {
    return (
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onClick}
        className="cursor-pointer"
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
