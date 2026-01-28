
import React, { useState } from 'react';
import { DashboardHeader, TabType } from './components/DashboardHeader';
import { MetricCard } from './components/MetricCard';
import { MainChart } from './components/MainChart';
import { UsageGrid } from './components/UsageGrid';
import { CustomerTable } from './components/CustomerTable';
import { CustomersView } from './components/CustomersView';
import { GrowthView } from './components/GrowthView';
import { ReportsView } from './components/ReportsView';
import { METRICS } from './constants';
import { TimeRange } from './types';
import { Sidebar } from './components/Sidebar';
import { InboxView } from './components/InboxView';
import { SettingsView } from './components/SettingsView';

const App: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('30D');
  const [activeTab, setActiveTab] = useState<TabType>('Overview');

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <div className="space-y-10 animate-in fade-in duration-500">
            {/* Metrics Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-100 border border-zinc-100 overflow-hidden">
              {METRICS.map((metric) => (
                <MetricCard key={metric.id} metric={metric} />
              ))}
            </section>

            {/* Visualization Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <MainChart />
                <CustomerTable />
              </div>
              
              <div className="space-y-10">
                <UsageGrid />
                
                {/* Insight Card */}
                <div className="p-6 border border-zinc-100 bg-white space-y-4">
                  <h3 className="text-sm font-semibold text-black flex items-center">
                    <span className="w-1.5 h-1.5 bg-black rounded-full mr-2"></span>
                    Quick Insights
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-[13px] leading-relaxed text-zinc-600">
                        Revenue has outpaced target by <span className="text-black font-semibold">12%</span> this month. Net retention is trending toward an all-time high of <span className="text-black font-semibold">105%</span>.
                      </p>
                    </div>
                    <div className="pt-4 border-t border-zinc-50 space-y-3">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400 uppercase tracking-widest">
                        <span>Burn Rate</span>
                        <span className="text-zinc-900">$120k / mo</span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400 uppercase tracking-widest">
                        <span>Runway</span>
                        <span className="text-zinc-900">32 months</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Section */}
                <div className="bg-black p-6 flex flex-col justify-between h-48 group">
                  <div className="space-y-2">
                    <h4 className="text-white text-sm font-semibold">Export Q2 Summary</h4>
                    <p className="text-zinc-400 text-[12px]">Generate a detailed investor-ready PDF report of your growth metrics.</p>
                  </div>
                  <button className="w-full bg-white text-black text-xs font-bold py-3 hover:bg-zinc-100 transition-colors uppercase tracking-widest">
                    Generate Report
                  </button>
                </div>
              </div>
            </section>
          </div>
        );
      case 'Customers':
        return <CustomersView />;
      case 'Growth':
        return <GrowthView />;
      case 'Reports':
        return <ReportsView />;
      case 'Inbox':
        return <InboxView />;
      case 'Settings':
        return <SettingsView />;
      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 bg-white">
        <DashboardHeader 
          timeRange={timeRange} 
          setTimeRange={setTimeRange} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
        />
        
        <div className="max-w-7xl mx-auto px-8 py-10">
          {renderContent()}
        </div>

        <footer className="mt-20 border-t border-zinc-100 px-8 py-8">
          <div className="flex justify-between items-center opacity-40">
            <span className="text-[10px] font-semibold tracking-widest uppercase">System Operational</span>
            <div className="flex space-x-4 text-[10px] font-semibold tracking-widest uppercase">
              <a href="#" className="hover:text-black">API Docs</a>
              <a href="#" className="hover:text-black">Status</a>
              <a href="#" className="hover:text-black">Support</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
