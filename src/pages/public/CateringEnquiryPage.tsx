import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  Trash2,
  Users,
} from 'lucide-react';
import { PublicLayout } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { useDemo } from '../../context/DemoContext';
import {
  BUSINESS_INFO,
  CATERING_CATEGORIES,
  CATERING_PRODUCTS,
} from '../../data/businessCatalog';
import { CateringCategory, SelectedMenuItem, ServiceMethod } from '../../types/demo';
import {
  addDaysToDateStr,
  evaluateCateringPolicy,
  formatAud,
  formatDisplayDate,
  getSydneyNow,
  isValidAustralianPhone,
  isValidEmail,
} from '../../utils/policyAndFormat';

const EVENT_TYPES = [
  'Office morning tea',
  'Corporate team breakfast',
  'Client meeting lunch',
  'Training session catering',
  'Small private celebration',
  'Private function enquiry',
];

const SERVICE_PREFERENCES: ServiceMethod[] = [
  'Delivery',
  'Collection',
  'Corporate catering',
  'Morning tea',
  'Lunch',
  'Private function enquiry',
];

const DIETARY_OPTIONS = [
  'Vegetarian',
  'Vegan Options',
  'Gluten-Conscious',
  'Dairy-Free',
  'Nut-Conscious',
  'Halal-Friendly Poultry',
];

export const CateringEnquiryPage: React.FC = () => {
  const { state, submitEnquiry } = useDemo();
  const [searchParams] = useSearchParams();
  const preselectId = searchParams.get('add');

  const defaultDate = addDaysToDateStr(getSydneyNow().dateStr, 3);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [stepError, setStepError] = useState<string | null>(null);

  // Step 1
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [company, setCompany] = useState('');
  const [eventType, setEventType] = useState('Office morning tea');
  const [eventDate, setEventDate] = useState(defaultDate);
  const [serviceTime, setServiceTime] = useState('10:00 AM');
  const [guestCount, setGuestCount] = useState(20);

  // Step 2
  const [fulfilmentMode, setFulfilmentMode] = useState<'Delivery' | 'Collection'>('Delivery');
  const [serviceMethods, setServiceMethods] = useState<ServiceMethod[]>([
    'Delivery',
    'Corporate catering',
    'Morning tea',
  ]);
  const [deliveryAddress, setDeliveryAddress] = useState('');

  // Step 3
  const [menuCatFilter, setMenuCatFilter] = useState<'All' | CateringCategory>('All');
  const [selectedItems, setSelectedItems] = useState<SelectedMenuItem[]>(() => {
    if (preselectId) {
      const found = CATERING_PRODUCTS.find((p) => p.id === preselectId);
      if (found) {
        return [
          {
            productId: found.id,
            name: found.name,
            quantity: Math.max(found.minQuantity, found.multipleOf ?? found.minQuantity),
            unitPriceAud: found.unitPriceAud,
            unitLabel: found.unitLabel,
            isVerifiedPrice: found.isVerifiedPrice,
          },
        ];
      }
    }
    return [
      {
        productId: 'cat-mt-mixed-savoury',
        name: 'Assorted Morning Tea Mixed Savoury',
        quantity: 20,
        unitPriceAud: 8.5,
        unitLabel: 'per person',
        isVerifiedPrice: true,
      },
    ];
  });
  const [dietaryPreferences, setDietaryPreferences] = useState<string[]>([]);
  const [allergiesAndInstructions, setAllergiesAndInstructions] = useState('');
  const [estimatedBudget, setEstimatedBudget] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');

  const policyEval = useMemo(
    () => evaluateCateringPolicy(eventDate, state.policySettings),
    [eventDate, state.policySettings]
  );

  const indicativeSubtotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.quantity * item.unitPriceAud, 0),
    [selectedItems]
  );

  const toggleServiceMethod = (method: ServiceMethod) => {
    setServiceMethods((prev) =>
      prev.includes(method) ? prev.filter((m) => m !== method) : [...prev, method]
    );
    if (method === 'Delivery' || method === 'Collection') {
      setFulfilmentMode(method);
    }
  };

  const toggleDietary = (opt: string) => {
    setDietaryPreferences((prev) =>
      prev.includes(opt) ? prev.filter((d) => d !== opt) : [...prev, opt]
    );
  };

  const addOrIncrementProduct = (productId: string) => {
    const prod = CATERING_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      const increment = prod.multipleOf ?? 1;
      if (existing) {
        return prev.map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + increment } : i
        );
      }
      return [
        ...prev,
        {
          productId: prod.id,
          name: prod.name,
          quantity: Math.max(prod.minQuantity, increment),
          unitPriceAud: prod.unitPriceAud,
          unitLabel: prod.unitLabel,
          isVerifiedPrice: prod.isVerifiedPrice,
        },
      ];
    });
  };

  const adjustQuantity = (productId: string, deltaDir: -1 | 1) => {
    const prod = CATERING_PRODUCTS.find((p) => p.id === productId);
    const stepAmt = prod?.multipleOf ?? 1;
    const minQty = prod?.minQuantity ?? 1;
    setSelectedItems((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId) return item;
          const nextQty = item.quantity + deltaDir * stepAmt;
          if (nextQty < minQty) return null;
          return { ...item, quantity: nextQty };
        })
        .filter((x): x is SelectedMenuItem => x !== null)
    );
  };

  const removeItem = (productId: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.productId !== productId));
  };

  const validateAndNext = (targetStep: 2 | 3 | 4) => {
    setStepError(null);
    if (step === 1) {
      if (!customerName.trim()) {
        setStepError('Please enter your full name.');
        return;
      }
      if (!isValidEmail(customerEmail)) {
        setStepError('Please enter a valid email address.');
        return;
      }
      if (!isValidAustralianPhone(customerPhone)) {
        setStepError('Please enter a valid Australian phone or mobile number.');
        return;
      }
      if (!policyEval.isValidDate) {
        setStepError(policyEval.notices[0]);
        return;
      }
      if (!guestCount || guestCount < 1) {
        setStepError('Please enter the expected number of guests.');
        return;
      }
    }
    if (step === 2) {
      if (fulfilmentMode === 'Delivery' && !deliveryAddress.trim()) {
        setStepError('Please enter a preferred delivery address or select Collection.');
        return;
      }
    }
    if (step === 3) {
      if (selectedItems.length === 0) {
        setStepError('Please select at least one catering item for your enquiry.');
        return;
      }
    }
    setStep(targetStep);
  };

  const handleSubmit = () => {
    setStepError(null);
    if (!policyEval.isValidDate) {
      setStepError(policyEval.notices[0]);
      setStep(1);
      return;
    }
    const created = submitEnquiry({
      customerName,
      customerEmail,
      customerPhone,
      company: company || undefined,
      eventType,
      eventDate,
      serviceTime,
      guestCount,
      serviceMethods,
      fulfilmentMode,
      deliveryAddress: fulfilmentMode === 'Delivery' ? deliveryAddress : undefined,
      selectedItems,
      dietaryPreferences,
      allergiesAndInstructions,
      estimatedBudgetAud: estimatedBudget ? Number(estimatedBudget) : undefined,
      additionalNotes,
      source: 'Website Form',
    });
    setSubmittedRef(created.referenceId);
  };

  const catalogFiltered =
    menuCatFilter === 'All'
      ? CATERING_PRODUCTS
      : CATERING_PRODUCTS.filter((p) => p.category === menuCatFilter);

  if (submittedRef) {
    return (
      <PublicLayout>
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="bg-white rounded-[32px] border border-[#075346]/25 p-8 sm:p-12 space-y-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#075346]/10 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7 text-[#075346]" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#075346] font-semibold">
                  Demonstration Reference
                </p>
                <h1 className="font-mono text-3xl sm:text-4xl font-semibold text-[#202D27]">
                  {submittedRef}
                </h1>
              </div>
            </div>

            <p className="text-base font-medium text-[#202D27] leading-relaxed">
              Your catering enquiry has been recorded in this demonstration. No real order has been
              placed.
            </p>

            <div className="bg-[#FCF8F1] rounded-2xl border border-[#E6EAE6] p-5 text-sm text-[#65716C] space-y-2 leading-relaxed">
              <p>
                <span className="font-semibold text-[#202D27]">Next in the workflow:</span>{' '}
                {submittedRef} has appeared immediately in the Staff Queue and Manager Dashboard in
                this browser’s demo environment, and a simulated assignment notification has been
                logged.
              </p>
              <p className="text-xs text-[#65716C]">
                For actual catering orders with The Wooden Whisk, please visit{' '}
                <a
                  href={BUSINESS_INFO.liveCateringPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 text-[#075346]"
                >
                  catering.woodenwhisk.com.au
                </a>
                .
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/staff-demo"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075346] text-[#FCF8F1] text-sm font-semibold hover:bg-[#033E35] transition-colors"
              >
                Open Staff Dashboard
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/manager-demo/enquiries"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E6EAE6] bg-white text-[#202D27] text-sm font-semibold hover:bg-[#F3EDE3] transition-colors"
              >
                View in Manager Enquiries
              </Link>
              <Link
                to="/demo-guide"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#075346] underline underline-offset-4"
              >
                Continue Demo Guide
              </Link>
            </div>
          </div>
        </section>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout emeraldHero>
      {/* V3 Emerald Header */}
      <section className="bg-[#075346] text-[#FCF8F1] pt-14 pb-12 px-4 sm:px-6 lg:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
            Simulated Enquiry Workflow · Australia/Sydney Time Zone
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium">
            Plan Your Catering Enquiry
          </h1>
          <p className="text-sm sm:text-base text-[#FCF8F1]/85 max-w-2xl leading-relaxed">
            Complete this 4-step demonstration request to experience Sydney notice-rule validation
            and operational routing to staff and managers. No real order or charge is created.
          </p>
        </div>
      </section>

      <section className="bg-[#FCF8F1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar & Stepper */}
        <div className="mb-8 space-y-3">
          <div className="w-full h-1.5 rounded-full bg-[#E6EAE6] overflow-hidden">
            <div
              className="h-full bg-[#075346] transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { num: 1, label: '01. Event Details' },
              { num: 2, label: '02. Service Preferences' },
              { num: 3, label: '03. Menu & Dietary' },
              { num: 4, label: '04. Review & Submit' },
            ].map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => {
                  if (item.num < step) setStep(item.num as 1 | 2 | 3 | 4);
                }}
                className={`px-4 py-3 rounded-2xl text-xs font-semibold text-left border transition-colors ${
                  step === item.num
                    ? 'bg-[#075346] text-[#FCF8F1] border-[#075346]'
                    : item.num < step
                      ? 'bg-[#EFC4A2]/45 text-[#033E35] border-[#EFC4A2]'
                      : 'bg-white text-[#65716C] border-[#E6EAE6]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 bg-white rounded-[28px] border border-[#E6EAE6] p-6 sm:p-9 space-y-6">
            {stepError && (
              <div
                role="alert"
                className="p-4 rounded-2xl bg-[#C65F54]/10 border border-[#C65F54]/30 text-sm text-[#8a362d] flex items-start gap-2.5"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#C65F54]" />
                <span>{stepError}</span>
              </div>
            )}

            {/* STEP 1 */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                  Event &amp; Contact Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Sarah Thompson"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-company"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Company or Organisation (Optional)
                    </label>
                    <input
                      id="enq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. North Shore Partners"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="name@example.com.au"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="0400 000 123"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-type"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Event Type *
                    </label>
                    <select
                      id="enq-type"
                      value={eventType}
                      onChange={(e) => setEventType(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-white focus:border-[#075346] focus:outline-none"
                    >
                      {EVENT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="enq-guests"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Number of Guests *
                    </label>
                    <input
                      id="enq-guests"
                      type="number"
                      min={1}
                      max={500}
                      value={guestCount}
                      onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 font-mono tabular-nums focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-date"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Event Date (Australia/Sydney) *
                    </label>
                    <input
                      id="enq-date"
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 font-mono focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-time"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Preferred Service Time *
                    </label>
                    <input
                      id="enq-time"
                      type="text"
                      value={serviceTime}
                      onChange={(e) => setServiceTime(e.target.value)}
                      placeholder="e.g. 10:00 AM"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Policy Evaluation Feedback */}
                <div
                  className={`p-4 rounded-2xl border text-xs space-y-1.5 ${
                    !policyEval.isValidDate
                      ? 'bg-[#C65F54]/10 border-[#C65F54]/30 text-[#8a362d]'
                      : policyEval.requiresManagerReview
                        ? 'bg-[#D09B53]/15 border-[#D09B53]/40 text-[#5e4219]'
                        : 'bg-[#F3EDE3] border-[#E6EAE6] text-[#202D27]'
                  }`}
                >
                  <p className="font-semibold">Catering Policy Check (Australia/Sydney)</p>
                  {policyEval.notices.map((n, i) => (
                    <p key={i}>• {n}</p>
                  ))}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => validateAndNext(2)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075346] text-[#FCF8F1] text-sm font-semibold hover:bg-[#033E35] transition-colors"
                  >
                    Continue to Service Preferences
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <div className="space-y-6">
                <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                  Service &amp; Fulfilment Preferences
                </h2>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#202D27]">Fulfilment Method</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {(['Delivery', 'Collection'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setFulfilmentMode(mode);
                          setServiceMethods((prev) => [
                            mode,
                            ...prev.filter((m) => m !== 'Delivery' && m !== 'Collection'),
                          ]);
                        }}
                        className={`p-5 rounded-2xl border text-left transition-colors ${
                          fulfilmentMode === mode
                            ? 'bg-[#EFC4A2]/35 border-[#075346] text-[#033E35]'
                            : 'bg-[#FCF8F1] border-[#E6EAE6] text-[#202D27]'
                        }`}
                      >
                        <p className="font-semibold text-sm">{mode}</p>
                        <p className="text-xs text-[#65716C] mt-1">
                          {mode === 'Delivery'
                            ? 'Deliver to your office or venue (subject to confirmation).'
                            : `Collect from ${BUSINESS_INFO.addressLine1}, St Leonards.`}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {fulfilmentMode === 'Delivery' && (
                  <div>
                    <label
                      htmlFor="enq-address"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Preferred Delivery Address *
                    </label>
                    <input
                      id="enq-address"
                      type="text"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street address, suite/level, suburb"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] bg-[#FCF8F1]/40 focus:border-[#075346] focus:bg-white focus:outline-none"
                    />
                  </div>
                )}

                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#202D27]">
                    Additional Service Categories
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SERVICE_PREFERENCES.filter((s) => s !== 'Delivery' && s !== 'Collection').map(
                      (pref) => {
                        const active = serviceMethods.includes(pref);
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => toggleServiceMethod(pref)}
                            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                              active
                                ? 'bg-[#075346] text-[#FCF8F1] border-[#075346]'
                                : 'bg-[#FCF8F1] text-[#202D27] border-[#E6EAE6]'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E6EAE6]">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E6EAE6] text-sm font-medium hover:bg-[#F3EDE3]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => validateAndNext(3)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075346] text-[#FCF8F1] text-sm font-semibold hover:bg-[#033E35] transition-colors"
                  >
                    Continue to Menu Requirements
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                    Menu Selection &amp; Dietary Notes
                  </h2>
                  <span className="font-mono text-sm font-semibold text-[#075346] tabular-nums">
                    Indicative Subtotal: {formatAud(indicativeSubtotal)}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setMenuCatFilter('All')}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                        menuCatFilter === 'All'
                          ? 'bg-[#075346] text-[#FCF8F1]'
                          : 'bg-[#F3EDE3] text-[#202D27]'
                      }`}
                    >
                      All
                    </button>
                    {CATERING_CATEGORIES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setMenuCatFilter(c)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold ${
                          menuCatFilter === c
                            ? 'bg-[#075346] text-[#FCF8F1]'
                            : 'bg-[#F3EDE3] text-[#202D27]'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>

                  <div className="max-h-[380px] overflow-y-auto space-y-2.5 pr-1">
                    {catalogFiltered.map((prod) => (
                      <div
                        key={prod.id}
                        className="p-3.5 rounded-2xl border border-[#E6EAE6] bg-[#FCF8F1]/70 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {prod.image && (
                            <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#E6EAE6] shrink-0 hidden sm:block">
                              <ResilientImage
                                src={prod.image}
                                alt={prod.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#202D27] truncate">
                              {prod.name}
                            </p>
                            <p className="text-xs text-[#65716C] tabular-nums">
                              {formatAud(prod.unitPriceAud)} {prod.unitLabel} · Min{' '}
                              {prod.minQuantity}
                              {!prod.isVerifiedPrice ? ' · Demo estimate' : ''}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => addOrIncrementProduct(prod.id)}
                          className="px-4 py-2 rounded-full bg-[#075346] text-[#FCF8F1] text-xs font-semibold shrink-0 hover:bg-[#033E35] transition-colors"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected Basket inline for mobile convenience */}
                <div className="lg:hidden bg-[#F3EDE3] rounded-2xl border border-[#E6EAE6] p-4 space-y-3">
                  <h3 className="text-sm font-semibold text-[#202D27]">
                    Selected Items ({selectedItems.length})
                  </h3>
                  {selectedItems.map((item) => (
                    <div
                      key={item.productId}
                      className="bg-white rounded-xl p-3 border border-[#E6EAE6] flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-medium text-[#202D27] truncate">{item.name}</span>
                      <span className="font-mono tabular-nums font-semibold shrink-0">
                        {item.quantity} × {formatAud(item.unitPriceAud)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Dietary & Instructions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E6EAE6]">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#202D27]">Dietary Preferences</p>
                    <div className="flex flex-wrap gap-2">
                      {DIETARY_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => toggleDietary(opt)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                            dietaryPreferences.includes(opt)
                              ? 'bg-[#075346] text-white border-[#075346]'
                              : 'bg-[#FCF8F1] text-[#202D27] border-[#E6EAE6]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-budget"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Estimated Budget in AUD (Optional)
                    </label>
                    <input
                      id="enq-budget"
                      type="number"
                      min={0}
                      value={estimatedBudget}
                      onChange={(e) => setEstimatedBudget(e.target.value)}
                      placeholder="e.g. 450"
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] font-mono tabular-nums focus:border-[#075346] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-allergies"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Allergies &amp; Special Instructions
                    </label>
                    <textarea
                      id="enq-allergies"
                      rows={3}
                      value={allergiesAndInstructions}
                      onChange={(e) => setAllergiesAndInstructions(e.target.value)}
                      placeholder="Note any allergies, labelling preferences, or kitchen instructions..."
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] focus:border-[#075346] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-notes"
                      className="block text-xs font-semibold text-[#202D27] mb-1.5"
                    >
                      Additional Event Notes
                    </label>
                    <textarea
                      id="enq-notes"
                      rows={3}
                      value={additionalNotes}
                      onChange={(e) => setAdditionalNotes(e.target.value)}
                      placeholder="Building access, loading dock, or setup notes..."
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E6EAE6] focus:border-[#075346] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E6EAE6]">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E6EAE6] text-sm font-medium hover:bg-[#F3EDE3]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => validateAndNext(4)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075346] text-[#FCF8F1] text-sm font-semibold hover:bg-[#033E35] transition-colors"
                  >
                    Review Summary
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4 */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                  Review &amp; Submit Demo Enquiry
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
                  <div className="p-5 rounded-2xl bg-[#FCF8F1] border border-[#E6EAE6] space-y-1.5">
                    <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#075346]">
                      Customer Details
                    </p>
                    <p className="font-semibold text-[#202D27]">{customerName}</p>
                    {company && <p className="text-[#65716C]">{company}</p>}
                    <p>{customerEmail}</p>
                    <p className="font-mono text-xs">{customerPhone}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FCF8F1] border border-[#E6EAE6] space-y-1.5">
                    <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#075346]">
                      Event &amp; Fulfilment
                    </p>
                    <p className="font-semibold text-[#202D27]">
                      {eventType} · {guestCount} Guests
                    </p>
                    <p>
                      {formatDisplayDate(eventDate)} at {serviceTime} (Australia/Sydney)
                    </p>
                    <p>
                      {fulfilmentMode}
                      {fulfilmentMode === 'Delivery' && deliveryAddress
                        ? ` — ${deliveryAddress}`
                        : ''}
                    </p>
                  </div>
                </div>

                <div className="border border-[#E6EAE6] rounded-2xl overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-[#F3EDE3] text-xs text-[#202D27] border-b border-[#E6EAE6]">
                      <tr>
                        <th className="text-left px-4 py-3 font-semibold">Item</th>
                        <th className="text-right px-4 py-3 font-semibold">Qty</th>
                        <th className="text-right px-4 py-3 font-semibold">Unit Price</th>
                        <th className="text-right px-4 py-3 font-semibold">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E6EAE6]">
                      {selectedItems.map((item) => (
                        <tr key={item.productId}>
                          <td className="px-4 py-3">
                            <p className="font-medium text-[#202D27]">{item.name}</p>
                            <p className="text-xs text-[#65716C]">
                              {item.isVerifiedPrice ? 'Verified price' : 'Demo estimate'}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums">
                            {item.quantity}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums">
                            {formatAud(item.unitPriceAud)}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums font-medium">
                            {formatAud(item.quantity * item.unitPriceAud)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-[#F3EDE3] border-t border-[#E6EAE6]">
                      <tr>
                        <td
                          colSpan={3}
                          className="px-4 py-3.5 text-right font-semibold text-[#202D27]"
                        >
                          Indicative Product Subtotal (Excl. pending delivery/tax)
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums font-semibold text-[#075346]">
                          {formatAud(indicativeSubtotal)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {(dietaryPreferences.length > 0 || allergiesAndInstructions) && (
                  <div className="p-5 rounded-2xl bg-[#FCF8F1] border border-[#E6EAE6] text-sm space-y-1">
                    <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#075346]">
                      Dietary &amp; Kitchen Notes
                    </p>
                    {dietaryPreferences.length > 0 && (
                      <p>Preferences: {dietaryPreferences.join(', ')}</p>
                    )}
                    {allergiesAndInstructions && <p>Instructions: {allergiesAndInstructions}</p>}
                  </div>
                )}

                <div className="p-5 rounded-2xl bg-[#EFC4A2]/35 border border-[#EFC4A2] text-xs text-[#202D27] space-y-1">
                  <p className="font-semibold text-[#033E35]">Demonstration Notice</p>
                  <p className="leading-relaxed">
                    Submitting this form creates a local demonstration record only. It does not
                    charge you, place a live order, or send messages to The Wooden Whisk. Final
                    delivery charges and tax treatment are reviewed by a manager in the quotation
                    stage.
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E6EAE6] text-sm font-medium hover:bg-[#F3EDE3]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075346] text-[#FCF8F1] text-sm font-semibold hover:bg-[#033E35] transition-colors"
                  >
                    Submit Demo Enquiry
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Live Enquiry & Quote Summary Rail */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-white rounded-[28px] border border-[#E6EAE6] p-6 space-y-5">
              <div className="border-b border-[#E6EAE6] pb-3.5">
                <p className="text-xs uppercase tracking-[0.16em] text-[#075346] font-semibold">
                  Live Summary
                </p>
                <h3 className="font-editorial text-2xl font-medium text-[#202D27] mt-0.5">
                  Your Catering Brief
                </h3>
              </div>

              <div className="space-y-2.5 text-xs text-[#65716C]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#075346] shrink-0" />
                  <span>
                    {formatDisplayDate(eventDate)} · {serviceTime}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#075346] shrink-0" />
                  <span>
                    {eventType} · <strong className="font-mono text-[#202D27]">{guestCount}</strong>{' '}
                    guests
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#075346] shrink-0" />
                  <span>
                    {fulfilmentMode}
                    {fulfilmentMode === 'Delivery' && deliveryAddress
                      ? ` — ${deliveryAddress}`
                      : ''}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6EAE6] space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-[#202D27]">
                  <span>Selected Items ({selectedItems.length})</span>
                  <span className="font-mono tabular-nums text-[#075346]">
                    {formatAud(indicativeSubtotal)}
                  </span>
                </div>

                {selectedItems.length === 0 ? (
                  <p className="text-xs text-[#65716C] py-2">
                    No items selected yet. Choose items in Step 3.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {selectedItems.map((item) => (
                      <div
                        key={item.productId}
                        className="p-3 rounded-2xl bg-[#FCF8F1] border border-[#E6EAE6] space-y-2 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="font-medium text-[#202D27] leading-snug">
                            {item.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#65716C] hover:text-[#C65F54] shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center gap-1.5 bg-white border border-[#E6EAE6] rounded-full px-2 py-0.5">
                            <button
                              type="button"
                              onClick={() => adjustQuantity(item.productId, -1)}
                              aria-label={`Decrease quantity for ${item.name}`}
                              className="p-0.5 text-[#075346]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono tabular-nums font-semibold w-6 text-center text-[#202D27]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => adjustQuantity(item.productId, 1)}
                              aria-label={`Increase quantity for ${item.name}`}
                              className="p-0.5 text-[#075346]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-mono tabular-nums font-semibold text-[#202D27]">
                            {formatAud(item.quantity * item.unitPriceAud)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E6EAE6] flex items-baseline justify-between">
                <span className="text-xs font-medium text-[#65716C]">Indicative Subtotal</span>
                <span className="font-mono text-lg font-semibold text-[#075346] tabular-nums">
                  {formatAud(indicativeSubtotal)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PublicLayout>
  );
};
