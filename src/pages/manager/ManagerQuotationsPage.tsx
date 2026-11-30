import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Printer,
  RotateCcw,
  Send,
  UserCheck,
} from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { PrintableQuoteModal } from '../../components/PrintableQuoteModal';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import { DemoQuotation } from '../../types/demo';
import { formatAud, formatDisplayDate } from '../../utils/policyAndFormat';

export const ManagerQuotationsPage: React.FC = () => {
  const {
    state,
    switchDemoRole,
    approveQuotation,
    rejectQuotation,
    sendSimulatedQuote,
    simulateCustomerAcceptance,
    updateQuotationDraft,
  } = useDemo();

  const [printQuote, setPrintQuote] = useState<DemoQuotation | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const handleApprove = (q: DemoQuotation) => {
    const res = approveQuotation(q.id);
    if (res.ok) {
      setBannerMessage(`Approved ${q.quoteNumber}. Ready to simulate customer dispatch.`);
    } else if (res.error) {
      setBannerMessage(res.error);
    }
  };

  const handleConfirmReject = (q: DemoQuotation) => {
    const res = rejectQuotation(
      q.id,
      rejectReason || 'Adjusted pricing or notice terms required before approval.'
    );
    if (res.ok) {
      setBannerMessage(`${q.quoteNumber} returned to Draft with manager review notes.`);
    }
    setRejectingId(null);
    setRejectReason('');
  };

  const handleSendSim = (q: DemoQuotation) => {
    const res = sendSimulatedQuote(q.id);
    if (res.ok) {
      setBannerMessage(
        `Simulated quotation dispatch generated for ${q.quoteNumber} (viewable in Notifications — no real email sent).`
      );
    }
  };

  const handleSimAcceptance = (q: DemoQuotation) => {
    const res = simulateCustomerAcceptance(q.id);
    if (res.ok && res.order) {
      setBannerMessage(
        `Simulated customer acceptance recorded! Created demo order ${res.order.orderNumber} with kitchen prep tasks.`
      );
    }
  };

  const handleQuickAdjustDelivery = (q: DemoQuotation, fee: number) => {
    updateQuotationDraft(
      q.id,
      {
        lineItems: q.lineItems,
        deliveryChargeAud: fee,
        deliveryChargeNote:
          fee > 0
            ? 'Manager adjusted illustrative delivery charge'
            : 'No delivery fee applied (collection / waived)',
        includeIllustrativeGst: q.includeIllustrativeGst,
        specialInstructions: q.specialInstructions,
      },
      q.status === 'Manager Review'
    );
    setBannerMessage(`Updated delivery charge on ${q.quoteNumber} to ${formatAud(fee)}.`);
  };

  return (
    <DashboardLayout
      mode="manager"
      title="Quotations & Approval Workflow"
      subtitle="Draft → Manager Review → Approved → Sent (Simulation) → Customer Acceptance → Demo Order"
    >
      <div className="space-y-5">
        {bannerMessage && (
          <div className="p-4 rounded-xl bg-white border border-[#23846B]/40 text-xs text-[#202D27] flex items-center justify-between gap-4">
            <span className="font-medium">{bannerMessage}</span>
            <button
              type="button"
              onClick={() => setBannerMessage(null)}
              className="text-xs underline text-[#66736E] hover:text-[#202D27]"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4">
          {state.quotations.map((q) => (
            <article
              key={q.id}
              className="bg-white rounded-xl border border-[#E6EAE6] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#075346] font-semibold">
                      {q.quoteNumber}
                    </span>
                    <span className="font-mono text-xs text-[#66736E]">{q.enquiryRef}</span>
                    <StatusIndicator label={q.status} />
                  </div>
                  <h2 className="text-base sm:text-lg font-semibold text-[#202D27] font-sans">
                    {q.customerName}
                    {q.company ? ` — ${q.company}` : ''}
                  </h2>
                  <p className="text-xs text-[#66736E]">
                    Event: {formatDisplayDate(q.eventDate)} at {q.serviceTime} · {q.guestCount}{' '}
                    guests · {q.fulfilmentMode}
                  </p>
                  <p className="text-xs text-[#66736E]">
                    Prepared by {q.preparedByName}
                    {q.approvedByName ? ` · Approved by ${q.approvedByName}` : ''}
                  </p>
                  {q.rejectionReason && (
                    <p className="text-xs text-[#963E35] bg-[#C65F54]/10 border border-[#C65F54]/30 px-2.5 py-1.5 rounded-lg mt-1">
                      Manager Return Note: {q.rejectionReason}
                    </p>
                  )}
                </div>

                <div className="lg:text-right space-y-1 shrink-0">
                  <p className="font-mono text-xl font-semibold tabular-nums text-[#202D27]">
                    {formatAud(q.totalAud)}
                  </p>
                  <p className="text-xs text-[#66736E] font-mono tabular-nums">
                    Items: {formatAud(q.subtotalAud)} · Delivery: {formatAud(q.deliveryChargeAud)}{' '}
                    · GST: {formatAud(q.gstAmountAud)}
                  </p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="pt-3.5 border-t border-[#E6EAE6] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setPrintQuote(q)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E6EAE6] bg-white text-[#202D27] font-semibold hover:bg-[#F7F8F6]"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#075346]" />
                    Printable Quote (DEMO)
                  </button>

                  {(q.status === 'Draft' ||
                    q.status === 'Manager Review' ||
                    q.status === 'Rejected — Returned to Draft') &&
                    q.fulfilmentMode === 'Delivery' && (
                      <button
                        type="button"
                        onClick={() =>
                          handleQuickAdjustDelivery(q, q.deliveryChargeAud === 0 ? 25 : 0)
                        }
                        className="px-3 py-1.5 rounded-lg border border-[#E6EAE6] text-[#66736E] hover:text-[#202D27] hover:bg-[#F7F8F6]"
                      >
                        {q.deliveryChargeAud === 0
                          ? 'Add Illustrative A$25 Delivery'
                          : 'Set Delivery A$0'}
                      </button>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {(q.status === 'Manager Review' || q.status === 'Draft') && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleApprove(q)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#075346] text-white font-semibold hover:bg-[#033E35]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve Quotation
                      </button>
                      <button
                        type="button"
                        onClick={() => setRejectingId(q.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#C65F54]/40 text-[#963E35] font-semibold hover:bg-[#C65F54]/10"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Return to Draft
                      </button>
                    </>
                  )}

                  {q.status === 'Approved' && (
                    <button
                      type="button"
                      onClick={() => handleSendSim(q)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#23846B] text-white font-semibold hover:bg-[#1c6a56]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send Quote (Simulation)
                    </button>
                  )}

                  {(q.status === 'Sent (Simulation)' ||
                    q.status === 'Approved' ||
                    q.status === 'Customer Accepted (Simulation)') && (
                    <button
                      type="button"
                      onClick={() => handleSimAcceptance(q)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#D09B53] text-white font-semibold hover:bg-[#be8b45]"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      Simulate Customer Acceptance → Create Order
                    </button>
                  )}
                </div>
              </div>

              {rejectingId === q.id && (
                <div className="p-3 rounded-xl bg-[#F7F8F6] border border-[#C65F54]/30 flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="Reason for returning quotation to draft..."
                    className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-[#E6EAE6] bg-white"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleConfirmReject(q)}
                      className="px-3 py-1.5 rounded-lg bg-[#C65F54] text-white text-xs font-semibold"
                    >
                      Confirm Return
                    </button>
                    <button
                      type="button"
                      onClick={() => setRejectingId(null)}
                      className="px-3 py-1.5 rounded-lg border border-[#E6EAE6] bg-white text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {printQuote && (
        <PrintableQuoteModal quote={printQuote} onClose={() => setPrintQuote(null)} />
      )}
    </DashboardLayout>
  );
};
