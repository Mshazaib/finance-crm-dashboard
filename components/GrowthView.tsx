
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { REVENUE_HISTORY } from '../constants';

const COHORT_DATA = [
  { month: 'Jan', new: 400, retained: 2400 },
  { month: 'Feb', new: 300, retained: 2600 },
  { month: 'Mar', new: 500, retained: 2500 },
  { month: 'Apr', new: 700, retained: 2800 },
  { month: 'May', new: 600, retained: 3100 },
  { month: 'Jun', new: 800, retained: 3400 },
];

export const GrowthView: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-black">Growth & Velocity</h2>
          <p className="text-sm text-zinc-500 mt-1">Detailed breakdown of acquisition loops and retention cohorts.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-8 border border-zinc-100 bg-white space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Net Revenue Retention</h3>
              <p className="text-3xl font-medium text-black mono mt-2">104.2%</p>
            </div>
            <span className="text-[11px] font-bold text-black border border-black px-2 py-0.5">+2.1% MoM</span>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_HISTORY}>
                <defs>
                  <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#000" stopOpacity={0.05}/>
                    <stop offset="95%" stopColor="#000" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#A1A1AA' }} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '4px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                  labelStyle={{ color: '#888', fontSize: '10px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#000" fill="url(#growthGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="p-8 border border-zinc-100 bg-white space-y-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Cohort Acquisition</h3>
              <p className="text-3xl font-medium text-black mono mt-2">12,402</p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={COHORT_DATA}>
                <CartesianGrid vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#A1A1AA' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: '#A1A1AA' }} />
                <Tooltip 
                  cursor={{ fill: '#f8f8f8' }}
                  contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '4px' }}
                  itemStyle={{ color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="retained" stackId="a" fill="#000" radius={[0, 0, 0, 0]} />
                <Bar dataKey="new" stackId="a" fill="#e5e5e5" radius={[0, 0, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="p-8 border border-zinc-100 bg-white">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Efficiency Multipliers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-1">
            <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">CAC Payback</p>
            <p className="text-xl font-medium text-black mono">4.2 Months</p>
            <p className="text-[11px] text-zinc-400 tracking-wide">Optimization of sales cycle in Q2 improved this by 12%.</p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">LTV / CAC Ratio</p>
            <p className="text-xl font-medium text-black mono">6.8x</p>
            <p className="text-[11px] text-zinc-400 tracking-wide">Enterprise contracts are the primary driver of high LTV.</p>
          </div>
          <div className="space-y-1">
            <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">Expansion MRR</p>
            <p className="text-xl font-medium text-black mono">$42,900</p>
            <p className="text-[11px] text-zinc-400 tracking-wide">Seeded primarily by seat upgrades in existing Team plans.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
