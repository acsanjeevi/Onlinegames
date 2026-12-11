'use client';

import { motion } from 'framer-motion';

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'accent';
  showLabel?: boolean;
  animated?: boolean;
}

export function ProgressBar({
  value,
  max = 100,
  size = 'md',
  variant = 'primary',
  showLabel = false,
  animated = true,
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  const heightClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const variantClasses = {
    primary: 'bg-gradient-primary shadow-glow-primary',
    success: 'bg-gradient-to-r from-green-500 to-emerald-500 shadow-lg shadow-green-500/50',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-500 shadow-lg shadow-yellow-500/50',
    danger: 'bg-gradient-to-r from-red-500 to-pink-500 shadow-lg shadow-red-500/50',
    accent: 'bg-gradient-accent shadow-glow-accent',
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-300">Progress</span>
          <span className="text-sm font-bold text-white">{Math.round(percentage)}%</span>
        </div>
      )}
      
      <div className={`w-full ${heightClasses[size]} bg-black/50 rounded-full overflow-hidden border border-white/10`}>
        <motion.div
          initial={animated ? { width: 0 } : { width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={animated ? { duration: 1, ease: 'easeOut' } : { duration: 0.3 }}
          className={`h-full ${variantClasses[variant]} rounded-full transition-all`}
        />
      </div>
    </div>
  );
}
