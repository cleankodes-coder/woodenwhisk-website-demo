import React, { useEffect, useState } from 'react';
import { CheckSquare, MapPin } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import { OrderPrepStatus } from '../../types/demo';
import { formatAud, formatDisplayDate } from '../../utils/policyAndFormat';

const PREP_OPTIONS: OrderPrepStatus[] = [
  'Scheduled',
  'Prep Confirmed',
  'In Kitchen',
  'Ready for Dispatch / Collection',
  'Completed — Demo',
];

export const ManagerOrdersPage: React.FC = () => {
  const { state, switchDemoRole, updateOrderPrepStatus, toggleOrderTask } = useDemo();
  const [filter, setFilter] = useState<'active' | 'completed' | 'all'>('all');

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const filteredOrders = state.orders.filter((o) => {
    if (filter === 'active') return o.prepStatus !== 'Completed — Demo';
    if (filter === 'completed') return o.prepStatus === 'Completed — Demo';
    return true;
  });

  return (
    <DashboardLayout
      mode="manager"
      title="Demo Orders Pipeline"
      subtitle="Confirmed and completed demonstration orders with kitchen prep checklists"
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex bg-white p-1 rounded-lg border border-[#E6EAE6]">
            {(['all', 'active', 'completed'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors ${
                  filter === tab ? 'bg-[#075346] text-white' : 'text-[#66736E] hover:text-[#202D27]'
                }`}
              >
                {tab === 'all'
                  ? `All (${state.orders.length})`
                  : tab === 'active'
                    ? 'Active Schedule'
                    : 'Completed — Demo'}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredOrders.map((ord) => (
            <div
              key={ord.id}
              className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#075346] font-semibold">
                      {ord.orderNumber}
                    </span>
                    <span className="font-mono text-[11px] text-[#66736E]">
                      Quote {ord.quoteNumber}
                    </span>
                    <StatusIndicator label={ord.prepStatus} />
                  </div>
                  <h2 className="text-base font-semibold text-[#202D27] font-sans">
                    {ord.customerName}
                    {ord.company ? ` (${ord.company})` : ''}
                  </h2>
                  <p className="text-xs text-[#66736E]">
                    {formatDisplayDate(ord.eventDate)} at {ord.serviceTime} · {ord.guestCount} guests
                  </p>
                </div>
                <div className="text-right space-y-1.5">
                  <p className="font-mono text-base font-semibold tabular-nums text-[#202D27]">
                    {formatAud(ord.totalAud)}
                  </p>
                  <select
                    value={ord.prepStatus}
                    onChange={(e) =>
                      updateOrderPrepStatus(ord.id, e.target.value as OrderPrepStatus)
                    }
                    className="px-2.5 py-1.5 rounded-lg border border-[#E6EAE6] text-xs font-medium bg-[#F7F8F6] text-[#202D27]"
                  >
                    {PREP_OPTIONS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="text-xs text-[#66736E] space-y-1">
                <p className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#075346] shrink-0 mt-0.5" />
                  <span>
                    {ord.fulfilmentMode}
                    {ord.deliveryAddress ? ` — ${ord.deliveryAddress}` : ' — Albany Street Café'}
                  </span>
                </p>
                <p>
                  <span className="font-semibold text-[#202D27]">Dietary:</span> {ord.dietarySummary}
                </p>
                <p>
                  <span className="font-semibold text-[#202D27]">Assigned Staff:</span>{' '}
                  {ord.assignedStaffName}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6EAE6] space-y-1.5">
                <p className="text-xs font-semibold text-[#202D27] flex items-center gap-1.5">
                  <CheckSquare className="w-3.5 h-3.5 text-[#23846B]" />
                  Preparation Tasks
                </p>
                {ord.tasks.map((t) => (
                  <label key={t.id} className="flex items-center gap-2 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={t.completed}
                      onChange={() => toggleOrderTask(ord.id, t.id)}
                      className="rounded border-[#E6EAE6]"
                    />
                    <span className={t.completed ? 'line-through text-[#66736E]' : 'text-[#202D27]'}>
                      {t.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};
