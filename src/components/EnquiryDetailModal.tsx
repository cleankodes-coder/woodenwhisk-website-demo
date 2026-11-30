import React, { useState } from 'react';
import { AlertTriangle, Clock, FileText, Send, ShieldAlert, X } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import { CateringEnquiry, EnquiryStatus } from '../types/demo';
import { formatAud, formatDisplayDate, formatTimestampSydney } from '../utils/policyAndFormat';
import { StatusIndicator } from './StatusIndicator';

interface EnquiryDetailModalProps {
  enquiry: CateringEnquiry;
  roleMode: 'staff' | 'manager';
  onClose: () => void;
  onOpenQuoteBuilder: (enquiry: CateringEnquiry) => void;
}

const ALL_STATUSES: EnquiryStatus[] = [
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

const STAFF_ALLOWED_STATUSES: EnquiryStatus[] = [
  'New',
  'In Review',
  'Awaiting Information',
  'Quote Drafted',
  'Awaiting Approval',
];

export const EnquiryDetailModal: React.FC<EnquiryDetailModalProps> = ({
  enquiry,
  roleMode,
  onClose,
  onOpenQuoteBuilder,
}) => {
  const {
    state,
    assignEnquiry,
    updateEnquiryStatus,
    addEnquiryNote,
    escalateToManager,
    createFollowUp,
  } = useDemo();

  const [noteText, setNoteText] = useState('');
  const [escalationReason, setEscalationReason] = useState('');
  const [followUpDate, setFollowUpDate] = useState(enquiry.eventDate);
  const [followUpNote, setFollowUpNote] = useState('');
  const [statusError, setStatusError] = useState<string | null>(null);

  const liveEnquiry = state.enquiries.find((e) => e.id === enquiry.id) ?? enquiry;
  const linkedQuotes = state.quotations.filter((q) => q.enquiryId === liveEnquiry.id);
  const history = state.activityLogs.filter((a) => a.entityRef === liveEnquiry.referenceId);

  const handleStatusChange = (nextStatus: EnquiryStatus) => {
    setStatusError(null);
    const res = updateEnquiryStatus(liveEnquiry.id, nextStatus);
    if (!res.ok && res.error) {
      setStatusError(res.error);
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    addEnquiryNote(liveEnquiry.id, noteText);
    setNoteText('');
  };

  const handleEscalate = () => {
    const reason = escalationReason.trim() || 'Requires manager review for notice/dietary terms';
    escalateToManager(liveEnquiry.id, reason);
    setEscalationReason('');
  };

  const handleFollowUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpNote.trim()) return;
    createFollowUp(liveEnquiry.id, followUpDate, followUpNote);
    setFollowUpNote('');
  };

  const statusChoices = roleMode === 'manager' ? ALL_STATUSES : STAFF_ALLOWED_STATUSES;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Enquiry ${liveEnquiry.referenceId}`}
      className="fixed inset-0 z-50 bg-[#033E35]/45 backdrop-blur-xs flex justify-end"
    >
      {/* Slide-over Detail Drawer */}
      <div className="bg-white w-full max-w-2xl h-full border-l border-[#E6EAE6] shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E6EAE6] flex items-start justify-between gap-4 bg-[#F7F8F6]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-[#075346]">
                {liveEnquiry.referenceId}
              </span>
              <StatusIndicator label={liveEnquiry.status} />
              <span className="text-[11px] text-[#66736E]">via {liveEnquiry.source}</span>
            </div>
            <h2 className="text-lg font-semibold text-[#202D27] font-sans">
              {liveEnquiry.customerName}
              {liveEnquiry.company ? ` — ${liveEnquiry.company}` : ''}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry detail"
            className="p-1.5 rounded-lg border border-[#E6EAE6] bg-white text-[#66736E] hover:text-[#202D27]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {statusError && (
            <div className="p-3 rounded-lg bg-[#C65F54]/10 border border-[#C65F54]/30 text-xs text-[#963E35] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{statusError}</span>
            </div>
          )}

          {liveEnquiry.policyFlags.length > 0 && (
            <div className="p-3.5 rounded-lg bg-[#D09B53]/12 border border-[#D09B53]/35 text-xs text-[#8C6122] space-y-1">
              <div className="flex items-center gap-1.5 font-semibold">
                <AlertTriangle className="w-4 h-4 text-[#D09B53]" />
                <span>Policy &amp; Notice Review Flags</span>
              </div>
              {liveEnquiry.policyFlags.map((flag, i) => (
                <p key={i}>• {flag}</p>
              ))}
            </div>
          )}

          {/* Top Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] space-y-1.5">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#66736E]">
                Contact
              </p>
              <p className="font-medium text-[#202D27] text-sm">{liveEnquiry.customerEmail}</p>
              <p className="font-mono text-[#66736E]">{liveEnquiry.customerPhone}</p>
              <p className="text-[#66736E] pt-1">
                Received {formatTimestampSydney(liveEnquiry.createdAt)}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] space-y-1.5">
              <p className="text-[11px] uppercase tracking-wider font-semibold text-[#66736E]">
                Event Schedule
              </p>
              <p className="font-semibold text-[#202D27] text-sm">
                {liveEnquiry.eventType} · {liveEnquiry.guestCount} guests
              </p>
              <p className="text-[#202D27]">
                {formatDisplayDate(liveEnquiry.eventDate)} at {liveEnquiry.serviceTime}
              </p>
              <p className="text-[#66736E]">
                {liveEnquiry.fulfilmentMode}
                {liveEnquiry.deliveryAddress ? ` — ${liveEnquiry.deliveryAddress}` : ''}
              </p>
            </div>
          </div>

          {/* Workflow Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl border border-[#E6EAE6] bg-white">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#66736E] mb-1.5">
                Enquiry Status
              </label>
              <select
                value={liveEnquiry.status}
                onChange={(e) => handleStatusChange(e.target.value as EnquiryStatus)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6EAE6] bg-[#F7F8F6] font-medium text-[#202D27]"
              >
                {statusChoices.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
                {!statusChoices.includes(liveEnquiry.status) && (
                  <option value={liveEnquiry.status}>{liveEnquiry.status}</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#66736E] mb-1.5">
                Assigned Staff
              </label>
              <select
                value={liveEnquiry.assignedStaffId ?? ''}
                onChange={(e) => assignEnquiry(liveEnquiry.id, e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-[#E6EAE6] bg-[#F7F8F6] text-[#202D27]"
              >
                <option value="">Unassigned</option>
                {state.staffAccounts.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.displayName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Requested Items */}
          <div className="border border-[#E6EAE6] rounded-xl overflow-hidden">
            <div className="bg-[#F7F8F6] px-4 py-2.5 flex items-center justify-between border-b border-[#E6EAE6]">
              <span className="text-xs font-semibold text-[#202D27]">Requested Menu Items</span>
              <span className="font-mono text-xs font-semibold text-[#075346] tabular-nums">
                Indicative: {formatAud(liveEnquiry.indicativeValueAud)}
              </span>
            </div>
            <div className="divide-y divide-[#E6EAE6]">
              {liveEnquiry.selectedItems.map((it) => (
                <div
                  key={it.productId}
                  className="px-4 py-2.5 flex items-center justify-between text-xs"
                >
                  <span>
                    <strong className="font-mono tabular-nums">{it.quantity}×</strong> {it.name}{' '}
                    <span className="text-[#66736E]">({it.unitLabel})</span>
                  </span>
                  <span className="font-mono tabular-nums font-medium text-[#202D27]">
                    {formatAud(it.quantity * it.unitPriceAud)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Dietary */}
          <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#E6EAE6] text-xs space-y-1">
            <p className="font-semibold text-[#202D27]">Dietary &amp; Allergy Notes</p>
            <p className="text-[#66736E]">
              Tags:{' '}
              {liveEnquiry.dietaryPreferences.length > 0
                ? liveEnquiry.dietaryPreferences.join(', ')
                : 'None specified'}
            </p>
            <p className="text-[#202D27]">
              Instructions: {liveEnquiry.allergiesAndInstructions || 'No special notes provided.'}
            </p>
          </div>

          {/* Linked Quotes + Action */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-[#E6EAE6] bg-[#F7F8F6]/60">
            <div className="text-xs space-y-1">
              <p className="font-semibold text-[#202D27]">
                Linked Quotations ({linkedQuotes.length})
              </p>
              {linkedQuotes.length === 0 ? (
                <p className="text-[#66736E]">No quotation drafted yet.</p>
              ) : (
                linkedQuotes.map((q) => (
                  <p key={q.id} className="font-mono text-[#202D27]">
                    {q.quoteNumber} · {q.status} · {formatAud(q.totalAud)}
                  </p>
                ))
              )}
            </div>
            <button
              type="button"
              onClick={() => onOpenQuoteBuilder(liveEnquiry)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#075346] text-white text-xs font-semibold hover:bg-[#033E35] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Prepare Draft Quotation
            </button>
          </div>

          {/* Notes & Follow-ups & Escalation */}
          <div className="grid grid-cols-1 gap-6">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-[#202D27]">
                Internal Notes ({liveEnquiry.internalNotes.length})
              </h3>
              <div className="max-h-40 overflow-y-auto space-y-2">
                {liveEnquiry.internalNotes.length === 0 ? (
                  <p className="text-xs text-[#66736E]">No internal notes yet.</p>
                ) : (
                  liveEnquiry.internalNotes.map((n) => (
                    <div
                      key={n.id}
                      className="p-3 rounded-lg bg-[#F7F8F6] border border-[#E6EAE6] text-xs space-y-0.5"
                    >
                      <p className="font-semibold text-[#202D27]">
                        {n.authorName} ·{' '}
                        <span className="font-normal text-[#66736E]">
                          {formatTimestampSydney(n.createdAt)}
                        </span>
                      </p>
                      <p className="text-[#202D27]/85">{n.text}</p>
                    </div>
                  ))
                )}
              </div>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Add an internal note..."
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-[#E6EAE6] focus:border-[#075346] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 rounded-lg bg-[#075346] text-white text-xs font-semibold hover:bg-[#033E35]"
                >
                  Save
                </button>
              </form>
            </div>

            <div className="space-y-4 pt-3 border-t border-[#E6EAE6]">
              <form onSubmit={handleFollowUp} className="space-y-2">
                <h3 className="text-xs font-semibold text-[#202D27]">Schedule Follow-up</h3>
                <div className="flex flex-wrap sm:flex-nowrap gap-2">
                  <input
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                    className="px-2.5 py-1.5 text-xs rounded-lg border border-[#E6EAE6]"
                  />
                  <input
                    type="text"
                    value={followUpNote}
                    onChange={(e) => setFollowUpNote(e.target.value)}
                    placeholder="Reminder note..."
                    className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-[#E6EAE6]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-lg border border-[#E6EAE6] text-xs font-semibold hover:bg-[#F7F8F6]"
                  >
                    Add
                  </button>
                </div>
              </form>

              {roleMode === 'staff' && (
                <div className="pt-3 border-t border-[#E6EAE6] space-y-2">
                  <p className="text-xs font-semibold text-[#202D27]">Escalate to Manager</p>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={escalationReason}
                      onChange={(e) => setEscalationReason(e.target.value)}
                      placeholder="Reason (e.g. short notice, custom staffing)..."
                      className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-[#E6EAE6]"
                    />
                    <button
                      type="button"
                      onClick={handleEscalate}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#D09B53] text-white text-xs font-semibold hover:bg-[#be8b45]"
                    >
                      <Send className="w-3 h-3" />
                      Escalate
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Activity History */}
          {history.length > 0 && (
            <div className="pt-4 border-t border-[#E6EAE6] space-y-2">
              <p className="text-xs font-semibold text-[#202D27] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#075346]" />
                Activity History
              </p>
              <div className="space-y-1.5 text-xs text-[#66736E]">
                {history.map((h) => (
                  <p key={h.id}>
                    <span className="font-mono text-[11px] text-[#66736E]">
                      {formatTimestampSydney(h.timestamp)}
                    </span>{' '}
                    · <span className="font-medium text-[#202D27]">{h.action}</span> — {h.summary}
                  </p>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
