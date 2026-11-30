import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { useDemo } from '../../context/DemoContext';

export const ManagerCustomersPage: React.FC = () => {
  const { state, switchDemoRole } = useDemo();
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const filtered = state.customers.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      (c.company ?? '').toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q)
    );
  });

  return (
    <DashboardLayout
      mode="manager"
      title="Demo Customers Directory"
      subtitle="Fictional Australian corporate & private sample records — not real Wooden Whisk customers"
    >
      <div className="space-y-5">
        <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#66736E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search synthetic demo contacts..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[#E6EAE6] bg-[#F7F8F6]/60 focus:bg-white focus:border-[#075346] focus:outline-none"
            />
          </div>
          <p className="text-xs text-[#66736E] font-mono tabular-nums">
            {filtered.length} fictional sample profiles shown
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-xl border border-[#E6EAE6] overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F8F6] border-b border-[#E6EAE6] text-[#66736E]">
              <tr>
                <th className="px-4 py-3 font-semibold">Contact Name</th>
                <th className="px-4 py-3 font-semibold">Company / Group</th>
                <th className="px-4 py-3 font-semibold">Synthetic Email</th>
                <th className="px-4 py-3 font-semibold">Synthetic Phone</th>
                <th className="px-4 py-3 font-semibold">Preferred Service</th>
                <th className="px-4 py-3 font-semibold">Dietary Notes</th>
                <th className="px-4 py-3 font-semibold text-right">Demo Enquiries</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAE6]">
              {filtered.map((cust) => (
                <tr key={cust.id} className="hover:bg-[#F7F8F6]">
                  <td className="px-4 py-3 font-semibold text-[#202D27]">{cust.name}</td>
                  <td className="px-4 py-3 text-[#66736E]">{cust.company || 'Private'}</td>
                  <td className="px-4 py-3 font-mono text-[#202D27]">{cust.email}</td>
                  <td className="px-4 py-3 font-mono tabular-nums text-[#66736E]">{cust.phone}</td>
                  <td className="px-4 py-3 text-[#202D27]">{cust.preferredService}</td>
                  <td className="px-4 py-3 text-[#075346]">{cust.dietaryNotes || '—'}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#202D27]">
                    {cust.totalDemoEnquiries}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {filtered.map((cust) => (
            <div
              key={cust.id}
              className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-2 text-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-sm text-[#202D27]">{cust.name}</p>
                  <p className="text-[#66736E]">{cust.company || 'Private'}</p>
                </div>
                <span className="font-mono font-semibold text-[#075346] bg-[#F7F8F6] border border-[#E6EAE6] px-2 py-0.5 rounded-md">
                  {cust.totalDemoEnquiries} enq
                </span>
              </div>
              <p className="font-mono text-[#66736E]">{cust.email}</p>
              <p className="font-mono text-[#66736E]">{cust.phone}</p>
              <p className="text-[#202D27]">
                Preferred: {cust.preferredService}
                {cust.dietaryNotes ? ` · ${cust.dietaryNotes}` : ''}
              </p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
