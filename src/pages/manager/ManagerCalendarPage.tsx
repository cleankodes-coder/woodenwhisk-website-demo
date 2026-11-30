import React, { useEffect, useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { EnquiryDetailModal } from '../../components/EnquiryDetailModal';
import { QuoteBuilderModal } from '../../components/QuoteBuilderModal';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import { CateringEnquiry } from '../../types/demo';
import { formatAud, formatDisplayDate, getSydneyNow } from '../../utils/policyAndFormat';

export const ManagerCalendarPage: React.FC = () => {
  const { state, switchDemoRole } = useDemo();
  const sydneyToday = getSydneyNow().dateStr;
  const [selectedEnquiry, setSelectedEnquiry] = useState<CateringEnquiry | null>(null);
  const [quoteTarget, setQuoteTarget] = useState<CateringEnquiry | null>(null);

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const upcomingEvents = useMemo(() => {
    return [...state.enquiries]
      .filter((e) => e.status !== 'Cancelled' && e.eventDate >= sydneyToday)
      .sort((a, b) => a.eventDate.localeCompare(b.eventDate));
  }, [state.enquiries, sydneyToday]);

  return (
    <DashboardLayout
      mode="manager"
      title="Catering Schedule Calendar"
      subtitle="Upcoming enquiries and confirmed demo events ordered by Australia/Sydney date"
    >
      <div className="space-y-3">
        {upcomingEvents.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E6EAE6] p-10 text-center text-sm text-[#66736E]">
            No upcoming catering dates scheduled.
          </div>
        ) : (
          upcomingEvents.map((ev) => (
            <div
              key={ev.id}
              onClick={() => setSelectedEnquiry(ev)}
              className="bg-white rounded-xl border border-[#E6EAE6] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#075346]/45 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#075346]/8 border border-[#075346]/15 flex items-center justify-center shrink-0">
                  <CalendarDays className="w-5 h-5 text-[#075346]" />
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#202D27]">
                      {formatDisplayDate(ev.eventDate)} · {ev.serviceTime}
                    </span>
                    <span className="font-mono text-[#075346] font-semibold">
                      {ev.referenceId}
                    </span>
                  </div>
                  <h2 className="text-base font-semibold text-[#202D27] font-sans">
                    {ev.customerName} — {ev.eventType}
                  </h2>
                  <p className="text-xs text-[#66736E]">
                    {ev.guestCount} guests · {ev.fulfilmentMode}
                    {ev.company ? ` · ${ev.company}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                <StatusIndicator label={ev.status} />
                <p className="font-mono text-sm font-semibold tabular-nums text-[#202D27]">
                  {formatAud(ev.indicativeValueAud)}
                </p>
              </div>
            </div>
          ))
        )}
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
