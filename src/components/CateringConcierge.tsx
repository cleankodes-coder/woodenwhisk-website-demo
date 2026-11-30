import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import { SelectedMenuItem } from '../types/demo';
import {
  addDaysToDateStr,
  evaluateCateringPolicy,
  formatAud,
  getSydneyNow,
  isValidAustralianPhone,
  isValidEmail,
} from '../utils/policyAndFormat';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface DraftEnquirySummary {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  company: string;
  eventType: string;
  eventDate: string;
  serviceTime: string;
  guestCount: number;
  fulfilmentMode: 'Delivery' | 'Collection';
  deliveryAddress: string;
  selectedItems: SelectedMenuItem[];
  indicativeSubtotalAud: number;
  dietaryPreferences: string[];
  allergiesAndInstructions: string;
}

const STARTER_PROMPTS = [
  'I need morning tea catering for 20 guests next Friday with vegetarian options.',
  'What are your grazing platter and slider options for a client lunch?',
  'How much advance notice is needed for catering?',
];

export const CateringConcierge: React.FC = () => {
  const { state, submitEnquiry, markWalkthroughStep } = useDemo();
  const [isOpen, setIsOpen] = useState(false);
  const [aiMode, setAiMode] = useState<'checking' | 'live-gemini' | 'guided-simulation'>('checking');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'greet-1',
      role: 'assistant',
      text: "Hello and welcome to The Wooden Whisk in St Leonards. I'm the Wooden Whisk Catering Concierge. Whether you're planning an office morning tea, team lunch, or small gathering, tell me roughly how many guests you're hosting and I can suggest options from our menu.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [draft, setDraft] = useState<DraftEnquirySummary | null>(null);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  // Guided simulation local state (only used when Gemini API key is not configured)
  const [simStep, setSimStep] = useState<number>(0);
  const [simInfo, setSimInfo] = useState({
    guestCount: 20,
    eventType: 'Morning tea',
    vegetarian: false,
    fulfilment: 'Delivery' as 'Delivery' | 'Collection',
    eventDate: addDaysToDateStr(getSydneyNow().dateStr, 4),
  });

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ prompt?: string }>;
      setIsOpen(true);
      markWalkthroughStep('askedConcierge');
      if (custom.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener('open-whisk-concierge', handler);
    return () => window.removeEventListener('open-whisk-concierge', handler);
  }, [markWalkthroughStep]);

  useEffect(() => {
    if (!isOpen) return;
    fetch('/api/health')
      .then((r) => r.json())
      .then((data: { aiMode?: string }) => {
        setAiMode(data.aiMode === 'live-gemini' ? 'live-gemini' : 'guided-simulation');
      })
      .catch(() => {
        setAiMode('guided-simulation');
      });
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, draft, submittedRef, loading]);

  const buildDraftFromSimulation = (info: typeof simInfo): DraftEnquirySummary => {
    const items: SelectedMenuItem[] = [];
    const guests = Math.max(6, info.guestCount);

    if (info.eventType.toLowerCase().includes('lunch')) {
      const wrapCount = Math.max(10, Math.ceil(guests / 10) * 10);
      const half = Math.max(10, Math.floor(wrapCount / 2 / 10) * 10);
      items.push({
        productId: 'cat-wrap-chicken-avo',
        name: 'Chicken & Avocado Wrap',
        quantity: half,
        unitPriceAud: 14.5,
        unitLabel: 'per wrap (halved)',
        isVerifiedPrice: true,
      });
      items.push({
        productId: 'cat-wrap-veg-roast',
        name: 'Roasted Veggies, Fetta & Sun-Dried Tomato Wrap',
        quantity: Math.max(10, wrapCount - half),
        unitPriceAud: 14.5,
        unitLabel: 'per wrap (halved)',
        isVerifiedPrice: true,
      });
      if (info.vegetarian) {
        items.push({
          productId: 'cat-veg-arancini',
          name: 'Vegetarian Arancini Ball',
          quantity: Math.max(10, guests),
          unitPriceAud: 2.9,
          unitLabel: 'per piece',
          isVerifiedPrice: true,
        });
      }
    } else {
      items.push({
        productId: 'cat-mt-mixed-savoury',
        name: 'Assorted Morning Tea Mixed Savoury',
        quantity: guests,
        unitPriceAud: 8.5,
        unitLabel: 'per person',
        isVerifiedPrice: true,
      });
      items.push({
        productId: 'cat-mini-croissants',
        name: 'Mini Croissants',
        quantity: guests,
        unitPriceAud: 3.5,
        unitLabel: 'per piece',
        isVerifiedPrice: true,
      });
      if (info.vegetarian) {
        items.push({
          productId: 'cat-yoghurt-granola',
          name: 'Mini Yoghurt & Granola Cups',
          quantity: Math.max(6, Math.round(guests * 0.5)),
          unitPriceAud: 4.5,
          unitLabel: 'per cup',
          isVerifiedPrice: true,
        });
      }
    }

    const subtotal = items.reduce((s, i) => s + i.quantity * i.unitPriceAud, 0);

    return {
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      company: '',
      eventType: info.eventType,
      eventDate: info.eventDate,
      serviceTime: info.eventType.toLowerCase().includes('lunch') ? '12:15 PM' : '10:00 AM',
      guestCount: guests,
      fulfilmentMode: info.fulfilment,
      deliveryAddress: '',
      selectedItems: items,
      indicativeSubtotalAud: Number(subtotal.toFixed(2)),
      dietaryPreferences: info.vegetarian ? ['Vegetarian'] : [],
      allergiesAndInstructions: info.vegetarian
        ? 'Include dedicated vegetarian-labelled boxes.'
        : '',
    };
  };

  const runGuidedSimulation = (userText: string): string => {
    const lower = userText.toLowerCase();
    const guestMatch = lower.match(/(\d{1,3})\s*(people|guests|pax|staff|team)?/);
    const detectedGuests = guestMatch
      ? Math.max(6, Math.min(200, Number(guestMatch[1])))
      : simInfo.guestCount;
    const isLunch =
      lower.includes('lunch') ||
      lower.includes('wrap') ||
      lower.includes('sandwich') ||
      lower.includes('grazing');
    const isVeg = lower.includes('veg') || lower.includes('plant');
    const isCollection =
      lower.includes('collect') || lower.includes('pickup') || lower.includes('pick up');
    const isPolicyQuestion =
      lower.includes('notice') ||
      lower.includes('cutoff') ||
      lower.includes('policy') ||
      lower.includes('advance');

    if (isPolicyQuestion) {
      return 'Our live catering portal states orders should be placed at least 1 day in advance before the 2:00 PM Sydney cutoff on the preceding day (for same-day enquiries, we recommend emailing sales@woodenwhisk.com.au or texting 0490 363 092). Note that our downloadable catering menu also mentions 48-hour notice for weekend orders, so weekend enquiries are flagged for team confirmation. Would you like to explore catering items for an upcoming date?';
    }

    const updatedInfo = {
      ...simInfo,
      guestCount: detectedGuests,
      eventType: isLunch
        ? 'Office lunch'
        : lower.includes('breakfast')
          ? 'Corporate breakfast'
          : simInfo.eventType,
      vegetarian: simInfo.vegetarian || isVeg,
      fulfilment: isCollection ? ('Collection' as const) : ('Delivery' as const),
    };
    setSimInfo(updatedInfo);

    if (simStep === 0) {
      setSimStep(1);
      if (!isLunch && !lower.includes('morning tea') && !lower.includes('breakfast')) {
        return `Of course — happy to help plan for ${updatedInfo.guestCount} guests. Is this for breakfast, morning tea, or lunch, and do you have any dietary preferences such as vegetarian items?`;
      }
      const nextDraft = buildDraftFromSimulation(updatedInfo);
      const breakdown = nextDraft.selectedItems
        .map((i) => `• ${i.quantity} × ${i.name} (${formatAud(i.unitPriceAud)} ${i.unitLabel})`)
        .join('\n');
      return `Lovely. For ${updatedInfo.guestCount} guests (${updatedInfo.eventType}${updatedInfo.vegetarian ? ', including vegetarian options' : ''}), here is an indicative combination using verified menu prices:\n\n${breakdown}\n\nIndicative subtotal: ${formatAud(nextDraft.indicativeSubtotalAud)}. Would you prefer Delivery in the St Leonards area or Collection from Albany Street, and what date are you planning for? (Reply "prepare summary" whenever you're ready to review and submit.)`;
    }

    if (
      simStep >= 1 ||
      lower.includes('summary') ||
      lower.includes('submit') ||
      lower.includes('deliver') ||
      lower.includes('collect') ||
      lower.includes('friday') ||
      lower.includes('yes')
    ) {
      const nextDraft = buildDraftFromSimulation(updatedInfo);
      setDraft(nextDraft);
      setSimStep(2);
      return `I've prepared your structured demo catering summary below (${updatedInfo.guestCount} guests · ${formatAud(nextDraft.indicativeSubtotalAud)} indicative). Please enter your contact details and confirm the date below to submit this demonstration enquiry — no real order or charge will be created.`;
    }

    return 'Could you let me know your preferred date and whether you would like Delivery or Collection?';
  };

  const handleSend = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || loading) return;

    markWalkthroughStep('askedConcierge');
    setApiError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!overrideText) setInput('');

    if (aiMode === 'guided-simulation') {
      const reply = runGuidedSimulation(text);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: reply },
      ]);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = (await res.json()) as {
        mode?: string;
        reply?: string;
        preparedDraft?: DraftEnquirySummary | null;
        error?: string;
      };

      if (data.mode === 'unavailable') {
        setAiMode('guided-simulation');
        const simReply = runGuidedSimulation(text);
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: simReply },
        ]);
        return;
      }

      if (!res.ok || data.error) {
        setApiError(data.error || 'Unable to reach AI Concierge right now.');
        return;
      }

      if (data.reply) {
        setMessages((prev) => [
          ...prev,
          { id: `a-${Date.now()}`, role: 'assistant', text: data.reply! },
        ]);
      }

      if (data.preparedDraft) {
        setDraft({
          ...data.preparedDraft,
          eventDate:
            data.preparedDraft.eventDate && /^\d{4}-\d{2}-\d{2}$/.test(data.preparedDraft.eventDate)
              ? data.preparedDraft.eventDate
              : addDaysToDateStr(getSydneyNow().dateStr, 3),
        });
      }
    } catch {
      setApiError(
        'Connection issue reaching the server-side AI endpoint. You can switch to the full Catering Enquiry Form below.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmDraftSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    setDraftError(null);

    if (!draft.customerName.trim()) {
      setDraftError('Please enter your name.');
      return;
    }
    if (!isValidEmail(draft.customerEmail)) {
      setDraftError('Please enter a valid email address.');
      return;
    }
    if (!isValidAustralianPhone(draft.customerPhone)) {
      setDraftError('Please enter a valid Australian phone number.');
      return;
    }
    const policyCheck = evaluateCateringPolicy(draft.eventDate, state.policySettings);
    if (!policyCheck.isValidDate) {
      setDraftError(policyCheck.notices[0]);
      return;
    }
    if (draft.fulfilmentMode === 'Delivery' && !draft.deliveryAddress.trim()) {
      setDraftError('Please enter a delivery address or switch to Collection.');
      return;
    }
    if (draft.selectedItems.length === 0) {
      setDraftError('At least one menu item is required.');
      return;
    }

    const created = submitEnquiry({
      customerName: draft.customerName,
      customerEmail: draft.customerEmail,
      customerPhone: draft.customerPhone,
      company: draft.company || undefined,
      eventType: draft.eventType,
      eventDate: draft.eventDate,
      serviceTime: draft.serviceTime || '10:00 AM',
      guestCount: draft.guestCount,
      serviceMethods: [draft.fulfilmentMode, 'Corporate catering'],
      fulfilmentMode: draft.fulfilmentMode,
      deliveryAddress: draft.deliveryAddress,
      selectedItems: draft.selectedItems,
      dietaryPreferences: draft.dietaryPreferences,
      allergiesAndInstructions: draft.allergiesAndInstructions,
      source: 'AI Concierge',
    });

    setSubmittedRef(created.referenceId);
    setDraft(null);
    setMessages((prev) => [
      ...prev,
      {
        id: `done-${Date.now()}`,
        role: 'assistant',
        text: `Thank you — your demo catering enquiry (${created.referenceId}) has been recorded in this demonstration. No real order has been placed. You can now inspect it immediately in the Staff or Manager dashboard.`,
      },
    ]);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'greet-reset',
        role: 'assistant',
        text: "Hello! How can I help you plan catering with The Wooden Whisk today? Let me know your guest count, occasion, and any dietary requirements.",
      },
    ]);
    setDraft(null);
    setSubmittedRef(null);
    setDraftError(null);
    setApiError(null);
    setSimStep(0);
  };

  return (
    <>
      {/* Floating Launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            markWalkthroughStep('askedConcierge');
          }}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#033E35] text-[#FCF8F1] shadow-xl hover:bg-[#075346] border border-[#EFC4A2]/45 transition-transform duration-150 hover:-translate-y-0.5"
          aria-label="Open Wooden Whisk Catering Concierge"
        >
          <MessageSquare className="w-4 h-4 text-[#EFC4A2]" />
          <span className="text-sm font-medium whitespace-nowrap">Catering Concierge</span>
        </button>
      )}

      {/* Drawer Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Wooden Whisk Catering Concierge"
          className="fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[440px] max-h-[85vh] flex flex-col bg-white rounded-2xl border border-[#E6EAE6] shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#033E35] text-[#FCF8F1] px-5 py-4 flex items-start justify-between gap-3 border-b border-white/10">
            <div>
              <h2 className="font-editorial text-xl font-medium leading-tight">
                Wooden Whisk Catering Concierge
              </h2>
              <p className="text-[11px] text-[#EFC4A2]/90 mt-0.5">
                {aiMode === 'live-gemini'
                  ? 'Live Gemini AI Assistant · Demo Enquiry Preview'
                  : aiMode === 'guided-simulation'
                    ? 'Guided Simulation Mode · Demo Enquiry Preview'
                    : 'Connecting to Catering Concierge...'}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="p-1.5 rounded-md text-[#FCF8F1]/80 hover:text-white hover:bg-white/10"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Catering Concierge"
                className="p-1.5 rounded-md text-[#FCF8F1]/80 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FCF8F1]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                      ? 'bg-[#075346] text-[#FCF8F1]'
                      : 'bg-white text-[#202D27] border border-[#E6EAE6]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="space-y-2 pt-1">
                <p className="text-xs font-medium text-[#075346]">Suggested prompts:</p>
                <div className="flex flex-col gap-1.5">
                  {STARTER_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="text-left text-xs px-3 py-2.5 rounded-lg bg-white border border-[#E6EAE6] text-[#202D27] hover:border-[#075346] transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#E6EAE6] rounded-xl px-3.5 py-2.5 text-xs text-[#65716C]">
                  Reviewing menu options and pricing...
                </div>
              </div>
            )}

            {apiError && (
              <div className="p-3 rounded-lg bg-[#D09B53]/10 border border-[#D09B53]/35 text-xs text-[#202D27] space-y-2">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#D09B53]" />
                  <span>{apiError}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setAiMode('guided-simulation');
                      setApiError(null);
                    }}
                    className="underline font-medium text-[#075346]"
                  >
                    Switch to Guided Simulation
                  </button>
                  <Link to="/catering/enquiry" className="underline font-medium text-[#075346]">
                    Open Full Enquiry Form
                  </Link>
                </div>
              </div>
            )}

            {/* Structured Summary Card for Customer Confirmation */}
            {draft && (
              <form
                onSubmit={handleConfirmDraftSubmit}
                className="bg-white border border-[#075346]/40 rounded-xl p-4 space-y-3 text-xs"
              >
                <div className="flex items-center justify-between border-b border-[#E6EAE6] pb-2">
                  <span className="font-semibold text-[#033E35] text-sm">
                    Demo Enquiry Summary
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-[#075346]">
                    {formatAud(draft.indicativeSubtotalAud)}
                  </span>
                </div>

                <div className="space-y-1 text-[#202D27]/85">
                  <p>
                    <span className="font-medium">Occasion:</span> {draft.eventType} ·{' '}
                    {draft.guestCount} guests · {draft.fulfilmentMode}
                  </p>
                  <ul className="space-y-0.5 pl-3 list-disc">
                    {draft.selectedItems.map((it) => (
                      <li key={it.productId} className="tabular-nums">
                        {it.quantity} × {it.name} ({formatAud(it.quantity * it.unitPriceAud)})
                      </li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-[#65716C] pt-1">
                    Note: Severe allergies must be confirmed directly with our kitchen team. No real
                    order or charge is created.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your full name *"
                    value={draft.customerName}
                    onChange={(e) => setDraft({ ...draft, customerName: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="email"
                      required
                      placeholder="Email *"
                      value={draft.customerEmail}
                      onChange={(e) => setDraft({ ...draft, customerEmail: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-xs"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone (e.g. 0400 000 123) *"
                      value={draft.customerPhone}
                      onChange={(e) => setDraft({ ...draft, customerPhone: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="date"
                      required
                      value={draft.eventDate}
                      onChange={(e) => setDraft({ ...draft, eventDate: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-xs"
                    />
                    <select
                      value={draft.fulfilmentMode}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          fulfilmentMode: e.target.value as 'Delivery' | 'Collection',
                        })
                      }
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-xs bg-white"
                    >
                      <option value="Delivery">Delivery</option>
                      <option value="Collection">Collection</option>
                    </select>
                  </div>
                  {draft.fulfilmentMode === 'Delivery' && (
                    <input
                      type="text"
                      required
                      placeholder="Delivery address in Sydney *"
                      value={draft.deliveryAddress}
                      onChange={(e) => setDraft({ ...draft, deliveryAddress: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-xs"
                    />
                  )}
                </div>

                {draftError && <p className="text-[#C65F54] font-medium">{draftError}</p>}

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setDraft(null)}
                    className="px-2.5 py-1.5 rounded-md border border-[#E6EAE6] text-[#202D27]"
                  >
                    Keep Chatting
                  </button>
                  <button
                    type="submit"
                    className="px-3.5 py-1.5 rounded-full bg-[#075346] text-[#FCF8F1] font-semibold hover:bg-[#033E35]"
                  >
                    Submit Demo Enquiry
                  </button>
                </div>
              </form>
            )}

            {submittedRef && (
              <div className="bg-white border border-[#23846B]/40 rounded-xl p-3.5 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#033E35]">
                  <CheckCircle2 className="w-4 h-4 text-[#23846B]" />
                  <span>Recorded: {submittedRef}</span>
                </div>
                <p className="text-[#65716C]">
                  Your catering enquiry has been recorded in this demonstration. No real order has
                  been placed.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/staff-demo"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1 font-semibold text-[#075346] underline underline-offset-4"
                  >
                    Review in Staff Dashboard <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/manager-demo/enquiries"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1 font-semibold text-[#202D27] underline underline-offset-4"
                  >
                    Open Manager View
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="p-3.5 bg-white border-t border-[#E6EAE6] space-y-2">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about catering for 20 guests, dietary options..."
                aria-label="Message Catering Concierge"
                className="flex-1 px-3 py-2 text-sm rounded-lg border border-[#E6EAE6] focus:border-[#075346] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="p-2.5 rounded-full bg-[#075346] text-[#FCF8F1] disabled:opacity-40 hover:bg-[#033E35] transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="flex items-center justify-between text-[11px] text-[#65716C]">
              <span>Prices in AUD · Verified catalogue &amp; estimates</span>
              <Link
                to="/catering/enquiry"
                onClick={() => setIsOpen(false)}
                className="text-[#075346] hover:text-[#033E35] underline underline-offset-2 font-medium"
              >
                Full Enquiry Form
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
