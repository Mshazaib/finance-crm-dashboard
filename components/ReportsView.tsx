
import React from 'react';

const REPORT_FILES = [
  { name: 'Financial Summary Q2 2024.pdf', type: 'PDF', size: '1.2 MB', date: 'Jun 12, 2024' },
  { name: 'Operational Usage Audit.xlsx', type: 'Excel', size: '4.8 MB', date: 'Jun 10, 2024' },
  { name: 'Investor Pitch Deck Draft.pdf', type: 'PDF', size: '12.4 MB', date: 'Jun 05, 2024' },
  { name: 'Churn Analysis Cohort V2.csv', type: 'CSV', size: '156 KB', date: 'May 28, 2024' },
];

export const ReportsView: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-black">Export Engine</h2>
          <p className="text-sm text-zinc-500 mt-1">Generate automated or manual reports on business health.</p>
        </div>
        <button className="bg-black text-white text-[11px] font-bold px-6 py-3 uppercase tracking-widest hover:bg-zinc-800 transition-colors">
          Create New Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 border border-zinc-100 bg-white space-y-4 hover:border-black transition-colors cursor-pointer group">
          <div className="p-3 border border-zinc-100 w-fit bg-zinc-50 group-hover:bg-black group-hover:text-white transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="m17 17-5 5-5-5"/><path d="M4.5 15.5c-1.5 1.5-2.5 3-2.5 4.5 0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2 0-1.5-1-3-2.5-4.5"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-black uppercase tracking-tight">Financial Ledger</h4>
          <p className="text-[12px] text-zinc-500 leading-relaxed">Full breakdown of P&L, taxes, and bank settlements for the current period.</p>
        </div>
        <div className="p-6 border border-zinc-100 bg-white space-y-4 hover:border-black transition-colors cursor-pointer group">
          <div className="p-3 border border-zinc-100 w-fit bg-zinc-50 group-hover:bg-black group-hover:text-white transition-all">
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-black uppercase tracking-tight">Customer Audit</h4>
          <p className="text-[12px] text-zinc-500 leading-relaxed">Compliance-ready customer list including PII (if permitted) and contract terms.</p>
        </div>
        <div className="p-6 border border-zinc-100 bg-white space-y-4 hover:border-black transition-colors cursor-pointer group">
          <div className="p-3 border border-zinc-100 w-fit bg-zinc-50 group-hover:bg-black group-hover:text-white transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
          </div>
          <h4 className="text-sm font-semibold text-black uppercase tracking-tight">Usage Statistics</h4>
          <p className="text-[12px] text-zinc-500 leading-relaxed">Technical infrastructure overview for resource planning and unit economics.</p>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Archived Documents</h3>
        <div className="border border-zinc-100 bg-white divide-y divide-zinc-100">
          {REPORT_FILES.map((file) => (
            <div key={file.name} className="flex items-center justify-between px-6 py-4 hover:bg-zinc-50 transition-colors cursor-pointer">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-10 border border-zinc-200 bg-zinc-50 flex items-center justify-center text-[8px] font-bold text-zinc-400 uppercase">
                  {file.type}
                </div>
                <div>
                  <p className="text-sm font-medium text-black">{file.name}</p>
                  <p className="text-[11px] text-zinc-400 mono">Size: {file.size} — Issued: {file.date}</p>
                </div>
              </div>
              <button className="text-xs font-bold text-black border border-black px-4 py-2 hover:bg-black hover:text-white transition-all uppercase tracking-widest">
                Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
