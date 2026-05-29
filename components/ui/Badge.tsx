import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
  size?: 'sm' | 'md';
}

export function Badge({ variant = 'primary', size = 'md', className, children, ...props }: BadgeProps) {
  const variants = {
    primary: 'bg-action text-white',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    neutral: 'bg-bg-primary text-text-primary border border-border',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs font-medium',
    md: 'px-3 py-1.5 text-sm font-medium',
  };

  return (
    <span
      {...props}
      className={cn('inline-flex items-center rounded-12 whitespace-nowrap', variants[variant], sizes[size], className)}
    >
      {children}
    </span>
  );
}
