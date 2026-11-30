import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckSquare,
  FileText,
  ShieldAlert,
  Utensils,
} from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EnquiryDetailModal } from '../../components/EnquiryDetailModal';
import { QuoteBuilderModal } from '../../components/QuoteBuilderModal';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import { CateringEnquiry, OrderPrepStatus } from '../../types/demo';
import { formatAud, formatDisplayDate } from '../../utils/policyAndFormat';

const PREP_STATUSES: OrderPrepStatus[] = [
  'Scheduled',
  'Prep Confirmed',
  'In Kitchen',
  'Ready for Dispatch / Collection',
  'Completed — Demo',
];

export const StaffDashboardPage: React.FC = () => {
  const {
    state,
    activeUser,
    switchDemoRole,
    updateOrderPrepStatus,
    toggleOrderTask,
    markWalkthroughStep,
  } = useDemo();

  const [filterMode, setFilterMode] = useState<'mine' | 'all'>('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState<CateringEnquiry | null>(null);
  const [quoteEnquiry, setQuoteEnquiry] = useState<CateringEnquiry | null>(null);
  const [quoteToast, setQuoteToast] = useState<string | null>(null);

  useEffect(() => {
    if (state.activeRole !== 'staff') {
      switchDemoRole('staff');
    }
    markWalkthroughStep('reviewedInStaff');
  }, [markWalkthroughStep, state.activeRole, switchDemoRole]);

  const activeEnquiries = state.enquiries.filter(
    (e) =>
      e.status !== 'Completed — Demo' &&
      e.status !== 'Cancelled' &&
      (filterMode === 'all' || e.assignedStaffId === activeUser?.id)
  );

  const upcomingOrders = state.orders.filter((o) => o.prepStatus !== 'Completed — Demo');

  return (
    <DashboardLayout
      mode="staff"
      title="Staff Operations Queue"
      subtitle="Review assigned enquiries, prepare draft quotations, and manage kitchen prep tasks"
    >
      <div className="space-y-8">
        {quoteToast && (
          <div className="p-4 rounded-xl bg-white border border-[#23846B]/40 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-medium text-[#202D27]">{quoteToast}</span>
            <Link
              to="/manager-demo/quotations"
              onClick={() => switchDemoRole('manager')}
              className="inline-flex items-center gap-1.5 font-semibold text-[#075346] underline"
            >
              Switch to Manager Demo to Approve
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Staff Restriction Banner */}
        <div className="bg-white rounded-xl border border-[#E6EAE6] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start gap-2.5 text-[#66736E]">
            <ShieldAlert className="w-4 h-4 text-[#075346] shrink-0 mt-0.5" />
            <span>
              <strong className="text-[#202D27]">Staff Access Scope:</strong> Staff review
              enquiries, add internal notes, draft quotations, and update kitchen prep tasks. Final
              quote approvals and policy settings are restricted to Managers.
            </span>
          </div>
          <Link
            to="/manager-demo/quotations"
            onClick={() => switchDemoRole('manager')}
            className="px-3.5 py-2 rounded-lg bg-[#075346] text-white font-semibold shrink-0 whitespace-nowrap hover:bg-[#033E35] transition-colors"
          >
            Switch to Manager Demo
          </Link>
        </div>

        {/* Enquiries Queue */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#202D27]">
                Active Enquiries for Staff Review ({activeEnquiries.length})
              </h2>
              <p className="text-xs text-[#66736E]">
                Includes newly submitted demo enquiries and requests awaiting quotation drafts.
              </p>
            </div>
            <div className="inline-flex bg-white p-1 rounded-lg border border-[#E6EAE6] self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filterMode === 'all' ? 'bg-[#075346] text-white' : 'text-[#66736E]'
                }`}
              >
                All Active Queue
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('mine')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filterMode === 'mine' ? 'bg-[#075346] text-white' : 'text-[#66736E]'
                }`}
              >
                Assigned to Me
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {activeEnquiries.map((enq) => (
              <div
                key={enq.id}
                className="bg-white rounded-xl border border-[#E6EAE6] p-5 flex flex-col justify-between gap-4 hover:border-[#075346]/35 transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-[#075346] font-semibold">
                          {enq.referenceId}
                        </span>
                        <StatusIndicator label={enq.status} />
                      </div>
                      <h3 className="text-base font-semibold text-[#202D27] font-sans">
                        {enq.customerName}
                        {enq.company ? ` (${enq.company})` : ''}
                      </h3>
                    </div>
                    <span className="font-mono text-sm font-semibold tabular-nums text-[#202D27]">
                      {formatAud(enq.indicativeValueAud)}
                    </span>
                  </div>

                  <p className="text-xs text-[#66736E]">
                    {formatDisplayDate(enq.eventDate)} at {enq.serviceTime} · {enq.guestCount}{' '}
                    guests · {enq.fulfilmentMode}
                  </p>

                  {enq.allergiesAndInstructions && (
                    <p className="text-xs text-[#202D27] bg-[#F7F8F6] p-2.5 rounded-lg border border-[#E6EAE6]">
                      <span className="font-semibold">Dietary / Notes:</span>{' '}
                      {enq.allergiesAndInstructions}
                    </p>
                  )}

                  {enq.escalatedToManager && (
                    <p className="text-xs text-[#8C6122] flex items-center gap-1.5 font-medium">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#D09B53]" />
                      <span>Flagged / Escalated for Manager Review</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#E6EAE6]">
                  <span className="text-[11px] text-[#66736E]">
                    Assigned: {enq.assignedStaffName ?? 'Unassigned'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedEnquiry(enq)}
                      className="px-3 py-1.5 rounded-lg border border-[#E6EAE6] text-xs font-semibold text-[#202D27] hover:bg-[#F7F8F6]"
                    >
                      Open Details
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuoteEnquiry(enq)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#075346] text-white text-xs font-semibold hover:bg-[#033E35] transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Prepare Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Scheduled Demo Orders & Prep Checklists */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-[#075346]" />
            <h2 className="text-base font-semibold text-[#202D27]">
              Scheduled Demo Orders &amp; Kitchen Prep ({upcomingOrders.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {upcomingOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-[#E6EAE6] p-5 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-[#075346] font-semibold">
                      {order.orderNumber}
                    </p>
                    <h3 className="text-base font-semibold text-[#202D27] font-sans mt-0.5">
                      {order.customerName}
                    </h3>
                    <p className="text-xs text-[#66736E]">
                      {formatDisplayDate(order.eventDate)} at {order.serviceTime} ·{' '}
                      {order.guestCount} guests · {order.fulfilmentMode}
                    </p>
                  </div>
                  <select
                    value={order.prepStatus}
                    onChange={(e) =>
                      updateOrderPrepStatus(order.id, e.target.value as OrderPrepStatus)
                    }
                    aria-label={`Prep status for ${order.orderNumber}`}
                    className="px-2.5 py-1.5 rounded-lg border border-[#E6EAE6] text-xs font-semibold bg-[#F7F8F6] text-[#202D27]"
                  >
                    {PREP_STATUSES.map((ps) => (
                      <option key={ps} value={ps}>
                        {ps}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="text-xs text-[#66736E]">
                  <span className="font-semibold text-[#202D27]">Dietary Summary:</span>{' '}
                  {order.dietarySummary}
                </p>

                <div className="space-y-1.5 pt-2 border-t border-[#E6EAE6]">
                  <p className="text-xs font-semibold text-[#202D27] flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5 text-[#23846B]" />
                    Prep Tasks
                  </p>
                  {order.tasks.map((task) => (
                    <label
                      key={task.id}
                      className="flex items-center gap-2 text-xs text-[#202D27] cursor-pointer py-0.5"
                    >
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleOrderTask(order.id, task.id)}
                        className="rounded border-[#E6EAE6]"
                      />
                      <span className={task.completed ? 'line-through text-[#66736E]' : ''}>
                        {task.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedEnquiry && (
        <EnquiryDetailModal
          enquiry={selectedEnquiry}
          roleMode="staff"
          onClose={() => setSelectedEnquiry(null)}
          onOpenQuoteBuilder={(enq) => {
            setSelectedEnquiry(null);
            setQuoteEnquiry(enq);
          }}
        />
      )}

      {quoteEnquiry && (
        <QuoteBuilderModal
          enquiry={quoteEnquiry}
          onClose={() => setQuoteEnquiry(null)}
          onCreated={(quoteNum) =>
            setQuoteToast(
              `Quotation ${quoteNum} prepared and logged in demo workflow. Manager approval is required before sending.`
            )
          }
        />
      )}
    </DashboardLayout>
  );
};
