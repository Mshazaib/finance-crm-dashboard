
import React from 'react';
import { USAGE_BREAKDOWN } from '../constants';

export const UsageGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-px bg-zinc-100 border border-zinc-100 overflow-hidden">
      {USAGE_BREAKDOWN.map((item) => (
        <div key={item.category} className="bg-white p-6 flex flex-col justify-between h-40">
          <div className="flex flex-col space-y-1">
            <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">{item.category}</span>
            <span className="text-2xl font-medium text-black mono">{item.value}%</span>
          </div>
          <div className="w-full bg-zinc-50 h-1.5 overflow-hidden">
            <div 
              className="h-full bg-black transition-all duration-1000 ease-out" 
              style={{ width: `${item.value}%` }} 
            />
          </div>
        </div>
      ))}
    </div>
  );
};
