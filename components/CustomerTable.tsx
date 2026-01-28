
import React from 'react';
import { RECENT_CUSTOMERS } from '../constants';

export const CustomerTable: React.FC = () => {
  return (
    <div className="w-full border border-zinc-100 overflow-hidden bg-white">
      <div className="p-6 border-b border-zinc-100">
        <h2 className="text-sm font-semibold text-black">Recent Activity</h2>
        <p className="text-[12px] text-zinc-400">Chronological list of customer acquisitions and status changes.</p>
      </div>
      <table className="w-full text-left border-collapse">
        <thead className="bg-zinc-50 border-b border-zinc-100">
          <tr>
            <th className="px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Customer</th>
            <th className="px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Plan</th>
            <th className="px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider text-right">MRR</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-100">
          {RECENT_CUSTOMERS.map((customer) => (
            <tr key={customer.id} className="hover:bg-zinc-50 transition-colors group">
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-zinc-900">{customer.name}</span>
                  <span className="text-[11px] text-zinc-400 mono">Joined {customer.joined}</span>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="px-2 py-0.5 border border-zinc-200 text-[10px] font-semibold rounded text-zinc-600">
                  {customer.plan}
                </span>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    customer.status === 'Active' ? 'bg-black' : 
                    customer.status === 'Trial' ? 'bg-zinc-300' : 'bg-zinc-100 border border-zinc-300'
                  }`} />
                  <span className="text-[13px] text-zinc-600 font-medium">{customer.status}</span>
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <span className="text-sm font-medium text-black mono">
                  {customer.mrr > 0 ? `$${customer.mrr.toLocaleString()}` : '—'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="px-6 py-4 border-t border-zinc-100 flex justify-center">
        <button className="text-[12px] font-medium text-zinc-400 hover:text-black transition-colors">
          View all transactions →
        </button>
      </div>
    </div>
  );
};
