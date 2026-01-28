
import React, { useState } from 'react';
import { RECENT_CUSTOMERS } from '../constants';

export const CustomersView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = RECENT_CUSTOMERS.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.plan.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-medium tracking-tight text-black">Customer Directory</h2>
          <p className="text-sm text-zinc-500 mt-1">Manage, filter and export your customer data.</p>
        </div>
        <div className="flex space-x-2">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Filter by name or plan..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-zinc-200 px-3 py-2 text-xs w-64 focus:outline-none focus:border-black transition-colors"
            />
          </div>
          <button className="bg-black text-white text-[11px] font-bold px-4 py-2 uppercase tracking-widest hover:bg-zinc-800 transition-colors">
            Export CSV
          </button>
        </div>
      </div>

      <div className="border border-zinc-100 bg-white">
        <table className="w-full text-left border-collapse">
          <thead className="bg-zinc-50 border-b border-zinc-100">
            <tr>
              <th className="px-6 py-4 text-[11px] font-semibold text-zinc-500 uppercase tracking-widest">Customer Entity</th>
              <th className="px-6 py-4 text-[11px] font-semibold text-zinc-500 uppercase tracking-widest">Contract Tier</th>
              <th className="px-6 py-4 text-[11px] font-semibold text-zinc-500 uppercase tracking-widest">Operational Status</th>
              <th className="px-6 py-4 text-[11px] font-semibold text-zinc-500 uppercase tracking-widest text-right">Yield (MRR)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {filteredCustomers.map((customer) => (
              <tr key={customer.id} className="hover:bg-zinc-50 group">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-black">{customer.name}</span>
                    <span className="text-[11px] text-zinc-400 mono uppercase tracking-tight">ID: US-{customer.id}0023</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <span className="inline-block px-2 py-0.5 border border-zinc-200 text-[10px] font-bold tracking-wider rounded uppercase text-zinc-500 bg-zinc-50">
                    {customer.plan}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      customer.status === 'Active' ? 'bg-black' : 
                      customer.status === 'Trial' ? 'bg-zinc-300' : 'bg-white border border-zinc-300'
                    }`} />
                    <span className="text-xs font-medium text-zinc-600 uppercase tracking-wide">{customer.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="text-sm font-medium text-black mono">
                    {customer.mrr > 0 ? `$${customer.mrr.toLocaleString()}.00` : '0.00'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredCustomers.length === 0 && (
          <div className="py-20 text-center text-zinc-400 text-xs italic tracking-wide">
            No customer matches found in the current directory.
          </div>
        )}
      </div>
    </div>
  );
};
