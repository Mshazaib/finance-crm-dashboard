
import React from 'react';
import { TimeRange } from '../types';

export type TabType = 'Overview' | 'Customers' | 'Growth' | 'Reports' | 'Inbox' | 'Settings';

interface HeaderProps {
  timeRange: TimeRange;
  setTimeRange: (range: TimeRange) => void;
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const DashboardHeader: React.FC<HeaderProps> = ({ timeRange, setTimeRange, activeTab, setActiveTab }) => {
  const ranges: TimeRange[] = ['7D', '30D', '90D', '1Y'];
  const tabs: TabType[] = ['Overview', 'Customers', 'Growth'];

  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-100 px-8 bg-white sticky top-0 z-10">
      <div className="flex items-center space-x-6">
        <h1 className="text-sm font-semibold tracking-tight text-black">Console</h1>
        <div className="h-4 w-[1px] bg-zinc-200"></div>
        <nav className="flex items-center space-x-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[13px] font-medium pb-1 transition-all ${
                activeTab === tab
                  ? 'text-zinc-900 border-b-2 border-black translate-y-[2px]'
                  : 'text-zinc-400 hover:text-zinc-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex items-center space-x-1 bg-zinc-50 p-1 rounded-md">
        {ranges.map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-3 py-1 text-[11px] font-semibold transition-all rounded ${
              timeRange === range
                ? 'bg-white shadow-sm text-black border border-zinc-200'
                : 'text-zinc-500 hover:text-zinc-900'
            }`}
          >
            {range}
          </button>
        ))}
      </div>
    </header>
  );
};
