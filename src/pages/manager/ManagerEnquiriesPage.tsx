import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EnquiryDetailModal } from '../../components/EnquiryDetailModal';
import { QuoteBuilderModal } from '../../components/QuoteBuilderModal';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import { CateringEnquiry, EnquiryStatus } from '../../types/demo';
import {
  formatAud,
  formatDisplayDate,
  formatTimestampSydney,
} from '../../utils/policyAndFormat';

const STATUS_FILTERS: ('All' | EnquiryStatus)[] = [
  'All',
  'New',
  'In Review',
  'Awaiting Information',
  'Quote Drafted',
  'Awaiting Approval',
  'Quote Approved',
  'Quote Sent — Demo',
  'Customer Accepted — Demo',
  'Confirmed — Demo',
  'Completed — Demo',
  'Cancelled',
];

export const ManagerEnquiriesPage: React.FC = () => {
  const { state, switchDemoRole } = useDemo();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | EnquiryStatus>('All');
  const [selectedEnquiry, setSelectedEnquiry] = useState<CateringEnquiry | null>(null);
  const [quoteTarget, setQuoteTarget] = useState<CateringEnquiry | null>(null);

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return state.enquiries.filter((e) => {
      if (statusFilter !== 'All' && e.status !== statusFilter) return false;
      if (
        q &&
        !e.referenceId.toLowerCase().includes(q) &&
        !e.customerName.toLowerCase().includes(q) &&
        !(e.company ?? '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, state.enquiries, statusFilter]);

  return (
    <DashboardLayout
      mode="manager"
      title="Catering Enquiries"
      subtitle="Manage incoming website and AI Concierge catering enquiries"
    >
      <div className="space-y-5">
        {/* Controls */}
        <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#66736E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reference ID, customer, or company..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-[#E6EAE6] bg-[#F7F8F6]/60 focus:bg-white focus:border-[#075346] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2.5">
            <label htmlFor="enq-status-filter" className="text-xs font-medium text-[#66736E]">
              Status:
            </label>
            <select
              id="enq-status-filter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | EnquiryStatus)}
              className="px-3 py-2 text-xs rounded-lg border border-[#E6EAE6] bg-white font-medium text-[#202D27]"
            >
              {STATUS_FILTERS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block bg-white rounded-xl border border-[#E6EAE6] overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F8F6] border-b border-[#E6EAE6] text-[#66736E]">
              <tr>
                <th className="px-4 py-3 font-semibold">Reference</th>
                <th className="px-4 py-3 font-semibold">Customer &amp; Company</th>
                <th className="px-4 py-3 font-semibold">Event Date</th>
                <th className="px-4 py-3 font-semibold text-right">Guests</th>
                <th className="px-4 py-3 font-semibold">Service &amp; Dietary</th>
                <th className="px-4 py-3 font-semibold text-right">Indicative</th>
                <th className="px-4 py-3 font-semibold">Assigned Staff</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Last Activity</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EAE6]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-sm text-[#66736E]">
                    No catering enquiries match your filter criteria.
                  </td>
                </tr>
              ) : (
                filtered.map((enq) => (
                  <tr
                    key={enq.id}
                    onClick={() => setSelectedEnquiry(enq)}
                    className="hover:bg-[#F7F8F6] transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3 font-mono font-semibold text-[#075346] whitespace-nowrap">
                      {enq.referenceId}
                      <span className="block text-[10px] font-sans font-normal text-[#66736E]">
                        {enq.source}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-[#202D27]">{enq.customerName}</p>
                      <p className="text-[#66736E]">{enq.company || 'Private enquiry'}</p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <p className="font-medium text-[#202D27]">{formatDisplayDate(enq.eventDate)}</p>
                      <p className="text-[#66736E]">{enq.serviceTime}</p>
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-medium text-[#202D27]">
                      {enq.guestCount}
                    </td>
                    <td className="px-4 py-3 max-w-[200px]">
                      <p className="truncate font-medium text-[#202D27]">
                        {enq.fulfilmentMode} · {enq.selectedItems.length} item(s)
                      </p>
                      <p className="truncate text-[#66736E]">
                        {enq.dietaryPreferences.join(', ') || enq.allergiesAndInstructions || 'Standard'}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums font-semibold text-[#202D27] whitespace-nowrap">
                      {formatAud(enq.indicativeValueAud)}
                    </td>
                    <td className="px-4 py-3 text-[#66736E]">
                      {enq.assignedStaffName ?? 'Unassigned'}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <StatusIndicator label={enq.status} />
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-[#66736E] whitespace-nowrap">
                      {formatTimestampSydney(enq.lastActivityAt)}
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEnquiry(enq);
                        }}
                        className="px-3 py-1.5 rounded-lg border border-[#E6EAE6] bg-white font-semibold text-[#202D27] hover:bg-[#F7F8F6]"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Responsive Mobile Cards */}
        <div className="md:hidden space-y-3">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#E6EAE6] p-8 text-center text-sm text-[#66736E]">
              No catering enquiries match your filter criteria.
            </div>
          ) : (
            filtered.map((enq) => (
              <div
                key={enq.id}
                className="bg-white rounded-xl border border-[#E6EAE6] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#075346]">
                      {enq.referenceId}
                    </p>
                    <p className="font-semibold text-sm text-[#202D27] mt-0.5">
                      {enq.customerName}
                    </p>
                    <p className="text-xs text-[#66736E]">{enq.company || 'Private enquiry'}</p>
                  </div>
                  <StatusIndicator label={enq.status} />
                </div>
                <div className="flex items-center justify-between text-xs text-[#66736E] pt-2 border-t border-[#E6EAE6]">
                  <span>
                    {formatDisplayDate(enq.eventDate)} · {enq.guestCount} guests
                  </span>
                  <span className="font-mono font-semibold text-[#202D27] tabular-nums">
                    {formatAud(enq.indicativeValueAud)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEnquiry(enq)}
                  className="w-full py-2 rounded-lg border border-[#E6EAE6] text-xs font-semibold text-[#202D27] hover:bg-[#F7F8F6]"
                >
                  Open Enquiry Drawer
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {selectedEnquiry && (
        <EnquiryDetailModal
          enquiry={selectedEnquiry}
          roleMode="manager"
          onClose={() => setSelectedEnquiry(null)}
          onOpenQuoteBuilder={(enq) => {
            setSelectedEnquiry(null);
            setQuoteTarget(enq);
          }}
        />
      )}

      {quoteTarget && (
        <QuoteBuilderModal enquiry={quoteTarget} onClose={() => setQuoteTarget(null)} />
      )}
    </DashboardLayout>
  );
};
