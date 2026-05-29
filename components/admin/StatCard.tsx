import React from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
}

export function StatCard({ label, value, change, icon }: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className="bg-white rounded-16 border border-border p-6 shadow-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-text-muted text-sm font-medium">{label}</p>
          <h3 className="text-3xl font-bold text-text-primary mt-2">
            {typeof value === 'number' ? value.toLocaleString('vi-VN') : value}
          </h3>
          {change !== undefined && (
            <p className={cn('text-sm mt-2 font-semibold', isPositive ? 'text-green-600' : 'text-red-600')}>
              {isPositive ? '↑' : '↓'} {Math.abs(change)}% so với tháng trước
            </p>
          )}
        </div>
        {icon && <div className="text-2xl opacity-60">{icon}</div>}
      </div>
    </div>
  );
}
