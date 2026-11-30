import React, { useEffect } from 'react';
import { AlertTriangle, CheckCircle2, Circle } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';
import { formatDisplayDate, getSydneyNow } from '../../utils/policyAndFormat';

export const ManagerFollowUpsPage: React.FC = () => {
  const { state, switchDemoRole, toggleFollowUpComplete } = useDemo();
  const sydneyToday = getSydneyNow().dateStr;

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  const sorted = [...state.followUps].sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  return (
    <DashboardLayout
      mode="manager"
      title="Follow-ups & Reminders"
      subtitle="Track pending customer follow-ups and pre-event confirmation checks"
    >
      <div className="bg-white rounded-xl border border-[#E6EAE6] divide-y divide-[#E6EAE6]">
        {sorted.length === 0 ? (
          <p className="p-10 text-center text-sm text-[#66736E]">
            No follow-ups scheduled in the demo workspace.
          </p>
        ) : (
          sorted.map((fu) => {
            const isOverdue = !fu.completed && fu.dueDate < sydneyToday;
            return (
              <div
                key={fu.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F8F6]/60 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleFollowUpComplete(fu.id)}
                    aria-label={fu.completed ? 'Mark follow-up incomplete' : 'Mark follow-up complete'}
                    className="mt-0.5 text-[#202D27]"
                  >
                    {fu.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[#23846B]" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#66736E]/45" />
                    )}
                  </button>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#075346]">
                        {fu.enquiryRef}
                      </span>
                      <span className="text-[#66736E]">·</span>
                      <span className="font-semibold text-[#202D27]">{fu.customerName}</span>
                      {isOverdue && (
                        <StatusIndicator label="Overdue" tone="critical" />
                      )}
                      {fu.completed && <StatusIndicator label="Completed" tone="positive" />}
                    </div>
                    <p
                      className={`text-sm ${
                        fu.completed ? 'line-through text-[#66736E]' : 'text-[#202D27]'
                      }`}
                    >
                      {fu.note}
                    </p>
                    <p className="text-xs text-[#66736E] flex items-center gap-1.5">
                      {isOverdue && <AlertTriangle className="w-3.5 h-3.5 text-[#C65F54]" />}
                      <span>
                        Due {formatDisplayDate(fu.dueDate)} · Assigned to {fu.assignedToName}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFollowUpComplete(fu.id)}
                  className="px-3.5 py-1.5 rounded-lg border border-[#E6EAE6] bg-white text-xs font-semibold text-[#202D27] hover:bg-[#F7F8F6] shrink-0"
                >
                  {fu.completed ? 'Reopen' : 'Mark Complete'}
                </button>
              </div>
            );
          })
        )}
      </div>
    </DashboardLayout>
  );
};
