import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { PublicLayout, openConciergeWithPrompt } from '../../components/PublicLayout';
import { useDemo } from '../../context/DemoContext';
import { WalkthroughProgress } from '../../types/demo';

interface GuideStep {
  number: number;
  key: keyof WalkthroughProgress;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

export const DemoGuidePage: React.FC = () => {
  const { state, switchDemoRole, markWalkthroughStep, resetDemoData } = useDemo();
  const navigate = useNavigate();

  const steps: GuideStep[] = [
    {
      number: 1,
      key: 'visitedHome',
      title: 'Explore the redesigned website',
      description:
        'Start on the public homepage featuring St Leonards café dining, Single Origin coffee, verified menu prices, and direct links to live booking and ordering.',
      actionLabel: 'Open Homepage',
      onAction: () => navigate('/'),
    },
    {
      number: 2,
      key: 'visitedCatering',
      title: 'Open the catering page',
      description:
        'Browse verified catering categories including Morning Tea Savoury, Wraps, Sandwiches, Grazing Platters, and Sliders alongside published cutoff rules.',
      actionLabel: 'Open Catering Page',
      onAction: () => navigate('/catering'),
    },
    {
      number: 3,
      key: 'askedConcierge',
      title: 'Ask the AI assistant about catering for 20 guests',
      description:
        'Launch the Wooden Whisk Catering Concierge to ask for 20-guest morning tea suggestions, dietary options, and indicative AUD estimates.',
      actionLabel: 'Launch Catering Concierge',
      onAction: () =>
        openConciergeWithPrompt(
          'Hi, I need catering for 20 people next Friday for morning tea with vegetarian options.'
        ),
    },
    {
      number: 4,
      key: 'submittedEnquiry',
      title: 'Create a demonstration enquiry',
      description:
        'Complete the 4-step Catering Enquiry Form (or submit via the Concierge) to generate a unique WW-DEMO-2026-XXXX reference with Sydney cutoff validation.',
      actionLabel: 'Open Enquiry Form',
      onAction: () => navigate('/catering/enquiry'),
    },
    {
      number: 5,
      key: 'reviewedInStaff',
      title: 'Open the staff dashboard and review the request',
      description:
        'Switch into Staff Demo mode to inspect assigned enquiries, dietary notes, and kitchen prep checklists—note that manager approvals are locked for staff.',
      actionLabel: 'Enter Staff Dashboard',
      onAction: () => {
        switchDemoRole('staff');
        navigate('/staff-demo');
      },
    },
    {
      number: 6,
      key: 'preparedQuote',
      title: 'Prepare a quotation',
      description:
        'From an enquiry in the Staff Dashboard (or Quotations page), generate a draft quote with verified unit prices and submit it for Manager Review.',
      actionLabel: 'Prepare Quote in Staff View',
      onAction: () => {
        switchDemoRole('staff');
        navigate('/staff-demo');
      },
    },
    {
      number: 7,
      key: 'switchedToManager',
      title: 'Switch to manager demo mode',
      description:
        'Use the demo role switcher (explicitly labelled browser-only preview) to access the Manager Operations Console.',
      actionLabel: 'Switch to Manager Console',
      onAction: () => {
        switchDemoRole('manager');
        navigate('/manager-demo');
      },
    },
    {
      number: 8,
      key: 'approvedQuote',
      title: 'Approve the quotation',
      description:
        'Open Quotations in Manager Demo, review illustrative delivery/tax settings, approve the quote, and preview the printable DEMO watermark quotation.',
      actionLabel: 'Review & Approve Quotations',
      onAction: () => {
        switchDemoRole('manager');
        navigate('/manager-demo/quotations');
      },
    },
    {
      number: 9,
      key: 'simulatedAcceptance',
      title: 'Simulate customer acceptance',
      description:
        'Send the simulated quote and click "Simulate Customer Acceptance" to convert the approved quote into a demo order with kitchen prep tasks.',
      actionLabel: 'Simulate Acceptance in Quotations',
      onAction: () => {
        switchDemoRole('manager');
        navigate('/manager-demo/quotations');
      },
    },
    {
      number: 10,
      key: 'reviewedAnalyticsAndNotifs',
      title: 'Review notifications, the updated order pipeline and analytics',
      description:
        'Check simulated email/WhatsApp previews in Notifications, inspect the confirmed order pipeline, and see real-time metrics update in Analytics.',
      actionLabel: 'View Analytics & Notifications',
      onAction: () => {
        markWalkthroughStep('reviewedAnalyticsAndNotifs');
        switchDemoRole('manager');
        navigate('/manager-demo/analytics');
      },
    },
  ];

  const completedCount = steps.filter((s) => state.walkthrough[s.key]).length;
  const progressPct = Math.round((completedCount / steps.length) * 100);

  return (
    <PublicLayout emeraldHero>
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Zavyo AI Studio Interactive Walkthrough
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-balance leading-[1.06]">
              Explore the Wooden Whisk Digital Experience
            </h1>
            <p className="text-sm sm:text-base text-[#FCF8F1]/85 leading-relaxed">
              Follow this 10-step executable walkthrough to experience the full customer-to-manager
              catering workflow. Every step uses local browser demo records and never touches live
              business systems.
            </p>
          </div>

          <div className="bg-[#033E35] border border-white/15 rounded-[24px] p-6 shrink-0 space-y-2.5 min-w-[230px]">
            <div className="flex items-center justify-between text-xs text-[#FCF8F1]/80">
              <span>Progress</span>
              <span className="font-mono tabular-nums text-[#EFC4A2]">{progressPct}%</span>
            </div>
            <p className="font-mono text-2xl font-semibold tabular-nums text-[#FCF8F1]">
              {completedCount} / {steps.length} Steps
            </p>
            <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#EFC4A2] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 text-xs text-[#EFC4A2] hover:text-white pt-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo Dataset
            </button>
          </div>
        </div>

        <div className="w-full overflow-hidden leading-none text-[#FCF8F1]" aria-hidden="true">
          <svg
            viewBox="0 0 1440 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-6 sm:h-10 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0 24C300 54 660 0 1040 24C1240 36 1360 40 1440 22V48H0V24Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      <section className="bg-[#FCF8F1] max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
        {steps.map((step) => {
          const done = state.walkthrough[step.key];
          return (
            <div
              key={step.number}
              className={`bg-white rounded-[24px] border p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                done ? 'border-[#075346]/45' : 'border-[#E6EAE6]'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 shrink-0">
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[#075346]" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#202D27]/25" />
                  )}
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-mono text-[#075346] font-semibold">
                    Step {String(step.number).padStart(2, '0')} {done ? '· Completed' : ''}
                  </p>
                  <h2 className="font-editorial text-2xl font-medium text-[#202D27]">
                    {step.title}
                  </h2>
                  <p className="text-sm text-[#65716C] leading-relaxed max-w-2xl">
                    {step.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={step.onAction}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#075346] text-[#FCF8F1] text-xs font-semibold hover:bg-[#033E35] transition-colors shrink-0 whitespace-nowrap"
              >
                {step.actionLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}

        <div className="pt-6 text-xs text-[#65716C] flex flex-wrap items-center justify-between gap-3">
          <p>
            Note: In Browser-Only Demo Mode, changes are saved to your browser’s localStorage and are
            not synchronized across devices.
          </p>
          <Link to="/manager-demo/settings" className="underline underline-offset-4 text-[#075346]">
            Inspect Data &amp; Security Architecture
          </Link>
        </div>
      </section>
    </PublicLayout>
  );
};
