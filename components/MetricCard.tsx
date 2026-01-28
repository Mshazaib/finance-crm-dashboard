
import React from 'react';
import { Metric } from '../types';

const formatValue = (val: string | number, format?: string) => {
  if (typeof val === 'string') return val;
  if (format === 'currency') return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  if (format === 'percentage') return `${val}%`;
  return new Intl.NumberFormat('en-US').format(val);
};

export const MetricCard: React.FC<{ metric: Metric }> = ({ metric }) => {
  return (
    <div className="flex flex-col space-y-2 p-6 border border-zinc-100 bg-white">
      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-500">
        {metric.label}
      </span>
      <div className="flex items-baseline justify-between">
        <span className="text-3xl font-medium tracking-tight text-zinc-900 mono">
          {formatValue(metric.value, metric.format)}
        </span>
        <div className={`flex items-center text-[13px] font-medium ${metric.trend === 'up' ? 'text-zinc-900' : 'text-zinc-400'}`}>
          {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}
          <span className="ml-1">{Math.abs(metric.change)}%</span>
        </div>
      </div>
    </div>
  );
};
