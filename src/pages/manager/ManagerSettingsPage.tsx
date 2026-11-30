import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, ShieldCheck } from 'lucide-react';
import { DashboardLayout } from '../../components/DashboardLayout';
import { StatusIndicator } from '../../components/StatusIndicator';
import { useDemo } from '../../context/DemoContext';

export const ManagerSettingsPage: React.FC = () => {
  const { state, switchDemoRole, updatePolicySettings, resetDemoData } = useDemo();
  const [form, setForm] = useState(state.policySettings);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (state.activeRole !== 'manager') {
      switchDemoRole('manager');
    }
  }, [state.activeRole, switchDemoRole]);

  useEffect(() => {
    setForm(state.policySettings);
  }, [state.policySettings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const res = updatePolicySettings(form);
    if (res.ok) {
      setSavedMsg(
        'Simulated policy values updated for this browser session. Client confirmation is required before production use.'
      );
    } else if (res.error) {
      setSavedMsg(res.error);
    }
  };

  return (
    <DashboardLayout
      mode="manager"
      title="Policy & Demo Settings"
      subtitle="All settings below are demonstration defaults requiring client confirmation before production."
    >
      <div className="max-w-4xl space-y-6">
        {savedMsg && (
          <div className="p-3.5 rounded-xl bg-white border border-[#23846B]/30 text-xs text-[#202D27] flex items-center justify-between gap-3">
            <span>{savedMsg}</span>
            <StatusIndicator label="Session Updated" tone="positive" />
          </div>
        )}

        {/* Policy Settings Form */}
        <form
          onSubmit={handleSave}
          className="bg-white rounded-xl border border-[#E6EAE6] p-6 space-y-5"
        >
          <div className="border-b border-[#E6EAE6] pb-4 space-y-1">
            <h2 className="text-sm font-semibold text-[#202D27]">
              Configurable Catering Policy Rules
            </h2>
            <p className="text-xs text-[#66736E] leading-relaxed">
              Published portal rules (1-day advance, 2:00 PM cutoff) and downloadable menu rules
              (48-hour weekend notice) differ slightly. Requires client confirmation before
              production deployment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <label className="block text-xs font-medium text-[#202D27] mb-1.5">
                Standard Advance Notice (Days)
              </label>
              <input
                type="number"
                min={0}
                max={14}
                value={form.advanceNoticeDays}
                onChange={(e) =>
                  setForm({ ...form, advanceNoticeDays: Math.max(0, Number(e.target.value) || 0) })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E6EAE6] bg-[#F7F8F6]/50 text-sm text-[#202D27] font-mono tabular-nums focus:outline-none focus:border-[#075346]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#202D27] mb-1.5">
                Preceding-Day Cutoff Hour (24h Sydney Time)
              </label>
              <input
                type="number"
                min={0}
                max={23}
                value={form.cutoffHourSydney}
                onChange={(e) =>
                  setForm({
                    ...form,
                    cutoffHourSydney: Math.min(23, Math.max(0, Number(e.target.value) || 14)),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E6EAE6] bg-[#F7F8F6]/50 text-sm text-[#202D27] font-mono tabular-nums focus:outline-none focus:border-[#075346]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#202D27] mb-1.5">
                Weekend Notice Reference (Hours)
              </label>
              <input
                type="number"
                min={0}
                max={168}
                value={form.weekendNoticeHours}
                onChange={(e) =>
                  setForm({
                    ...form,
                    weekendNoticeHours: Math.max(0, Number(e.target.value) || 48),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E6EAE6] bg-[#F7F8F6]/50 text-sm text-[#202D27] font-mono tabular-nums focus:outline-none focus:border-[#075346]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#202D27] mb-1.5">
                Default Illustrative Delivery Fee (AUD)
              </label>
              <input
                type="number"
                min={0}
                step="1"
                value={form.illustrativeDeliveryFeeAud}
                onChange={(e) =>
                  setForm({
                    ...form,
                    illustrativeDeliveryFeeAud: Math.max(0, Number(e.target.value) || 0),
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E6EAE6] bg-[#F7F8F6]/50 text-sm text-[#202D27] font-mono tabular-nums focus:outline-none focus:border-[#075346]"
              />
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-[#202D27] pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.flagWeekendDiscrepancy}
                onChange={(e) => setForm({ ...form, flagWeekendDiscrepancy: e.target.checked })}
                className="mt-0.5 accent-[#075346]"
              />
              <span>
                Flag weekend requests for manager review due to published 1-day vs 48-hour policy
                difference
              </span>
            </label>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.applyIllustrativeGst}
                onChange={(e) => setForm({ ...form, applyIllustrativeGst: e.target.checked })}
                className="mt-0.5 accent-[#075346]"
              />
              <span>
                Apply illustrative {form.gstRatePercent}% GST by default on new quotation drafts
                (requires client tax confirmation)
              </span>
            </label>
          </div>

          <div className="pt-3 border-t border-[#E6EAE6] flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#075346] text-white text-xs font-semibold hover:bg-[#033E35] transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              Save Simulated Policy
            </button>
          </div>
        </form>

        {/* Security & Data Mode Architecture Disclosure */}
        <div className="bg-white rounded-xl border border-[#E6EAE6] p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[#202D27]">
              <ShieldCheck className="w-4 h-4 text-[#23846B]" />
              <h2 className="text-sm font-semibold">
                Demo Data Mode &amp; Production Security Architecture
              </h2>
            </div>
            <StatusIndicator label="Browser-Only Storage" tone="neutral" />
          </div>

          <div className="text-xs text-[#66736E] space-y-2.5 leading-relaxed">
            <p>
              <strong className="text-[#202D27] font-medium">
                Current Mode — Browser-Only Demo Storage:
              </strong>{' '}
              All enquiries, quotations, orders, and notifications are persisted locally in this
              browser’s <code className="font-mono text-[#202D27]">localStorage</code>. Data is not
              synchronized across devices or shared with other users, and role switching in the
              header is a UI-only demonstration convenience rather than production authentication.
            </p>
            <p>
              <strong className="text-[#202D27] font-medium">
                Production Deployment Path:
              </strong>{' '}
              Before live use, this application would connect to a server-backed database (e.g.,
              Cloud SQL or Firestore) with server-verified authentication, hashed credentials,
              managed sessions, and server-enforced RBAC checks on manager-only approvals and
              policy mutations.
            </p>
          </div>

          <div className="pt-4 border-t border-[#E6EAE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs text-[#66736E]">
              Restore the initial 20 enquiries, 12 quotations, 8 orders, and walkthrough state:
            </span>
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                setSavedMsg('Demonstration dataset reset to initial seed state.');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C65F54]/40 text-[#963E35] text-xs font-semibold hover:bg-[#C65F54]/5 shrink-0 self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo Dataset
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
