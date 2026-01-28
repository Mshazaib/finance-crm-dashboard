
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { REVENUE_HISTORY } from '../constants';

export const MainChart: React.FC = () => {
  return (
    <div className="w-full h-[350px] p-6 bg-white border border-zinc-100">
      <div className="mb-6">
        <h2 className="text-sm font-semibold text-black">Revenue Performance</h2>
        <p className="text-[12px] text-zinc-400">Monthly recurring revenue vs quarterly growth targets.</p>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={REVENUE_HISTORY}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#000" stopOpacity={0.05}/>
              <stop offset="95%" stopColor="#000" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="#f0f0f0" />
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#A1A1AA' }}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#A1A1AA' }}
            dx={-10}
            tickFormatter={(val) => `$${val/1000}k`}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#000', borderRadius: '4px', border: 'none', color: '#fff' }}
            itemStyle={{ color: '#fff', fontSize: '12px' }}
            labelStyle={{ color: '#aaa', fontSize: '10px', marginBottom: '4px' }}
            cursor={{ stroke: '#000', strokeWidth: 1 }}
          />
          <Area 
            type="monotone" 
            dataKey="revenue" 
            stroke="#000" 
            strokeWidth={2} 
            fillOpacity={1} 
            fill="url(#colorRevenue)" 
            animationDuration={1500}
          />
          <Line 
            type="monotone" 
            dataKey="target" 
            stroke="#e5e5e5" 
            strokeDasharray="5 5" 
            strokeWidth={1.5} 
            dot={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
