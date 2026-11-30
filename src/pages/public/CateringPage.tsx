import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Info,
  MessageSquare,
} from 'lucide-react';
import { PublicLayout, openConciergeWithPrompt } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { useDemo } from '../../context/DemoContext';
import {
  BUSINESS_INFO,
  CATERING_CATEGORIES,
  CATERING_PRODUCTS,
  GENERATED_IMAGES,
} from '../../data/businessCatalog';
import { CateringCategory } from '../../types/demo';
import { formatAud } from '../../utils/policyAndFormat';

const CURATED_GROUPS = [
  {
    title: 'Morning Tea & Breakfast Boxes',
    categories: ['Morning Tea Savoury', 'Morning Tea Sweet'] as CateringCategory[],
    image: GENERATED_IMAGES.morningTea,
    caption: 'Mini croissants, savoury mini quiches, banana bread slices and layered yoghurt granola cups.',
  },
  {
    title: 'Executive Wraps & Sandwiches',
    categories: ['Assorted Wraps', 'Assorted Sandwiches'] as CateringCategory[],
    image: GENERATED_IMAGES.wrapsPlatters,
    caption: 'Halved gourmet wraps and quartered point sandwiches prepared neatly in multiples of 10.',
  },
  {
    title: 'Grazing Platters, Canapés & Sliders',
    categories: ['Grazing Platters', 'Canapés', 'Sliders'] as CateringCategory[],
    image: GENERATED_IMAGES.v3SignaturePlatter,
    caption: 'Artisan grazing boards (5–8 guests), vegetarian arancini balls and grilled chicken sliders.',
  },
];

export const CateringPage: React.FC = () => {
  const { state, markWalkthroughStep } = useDemo();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategoryParam = searchParams.get('category');
  const resolvedInitialCategory: 'All' | CateringCategory =
    initialCategoryParam && CATERING_CATEGORIES.includes(initialCategoryParam as CateringCategory)
      ? (initialCategoryParam as CateringCategory)
      : 'All';

  const [activeCategory, setActiveCategory] = useState<'All' | CateringCategory>(
    resolvedInitialCategory
  );

  useEffect(() => {
    markWalkthroughStep('visitedCatering');
  }, [markWalkthroughStep]);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && CATERING_CATEGORIES.includes(param as CateringCategory)) {
      setActiveCategory(param as CateringCategory);
    }
  }, [searchParams]);

  const selectCategory = (cat: 'All' | CateringCategory) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const visibleProducts = useMemo(
    () =>
      activeCategory === 'All'
        ? CATERING_PRODUCTS
        : CATERING_PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <PublicLayout emeraldHero>
      {/* V3 Emerald Catering Flagship Hero */}
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 flex flex-col justify-center space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Workplace &amp; Event Catering · St Leonards
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.03] tracking-tight text-balance">
              Catering Made for Memorable Moments.
            </h1>
            <p className="text-base sm:text-lg text-[#FCF8F1]/85 leading-relaxed max-w-xl">
              From executive morning teas and halved gourmet wraps to abundant grazing platters,
              explore verified menu selections and test our guided catering enquiry workflow.
            </p>

            {/* Primary Conversion CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('catering-catalogue')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors"
              >
                Explore Catering Menu
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/catering/enquiry"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#033E35] border border-white/15 text-[#FCF8F1] text-sm font-medium hover:bg-[#022f28] transition-colors"
              >
                Plan Your Catering
              </Link>
              <a
                href={BUSINESS_INFO.liveCateringPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#FCF8F1]/90 hover:text-[#EFC4A2] underline underline-offset-4 transition-colors"
              >
                Order Online
                <ArrowUpRight className="w-4 h-4 text-[#EFC4A2]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 sm:p-6 lg:py-10 lg:pr-8 lg:pl-2 flex items-center">
            <div className="w-full h-full min-h-[340px] lg:min-h-[460px] rounded-[36px] lg:rounded-[48px] overflow-hidden border border-white/15 shadow-2xl">
              <ResilientImage
                src={GENERATED_IMAGES.wrapsPlatters}
                alt="Corporate lunch platter with halved wraps and point sandwiches on oak boards"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Soft organic wave transition into Cream */}
        <div className="w-full overflow-hidden leading-none text-[#F3EDE3]" aria-hidden="true">
          <svg
            viewBox="0 0 1440 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-7 sm:h-11 block"
            preserveAspectRatio="none"
          >
            <path
              d="M0 32C280 62 600 0 960 22C1200 36 1350 48 1440 30V56H0V32Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>

      {/* Curated Collection Trio on Soft Cream */}
      <section className="bg-[#F3EDE3] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
                Curated Occasions
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#202D27] mt-1.5">
                Catering Collections for Every Hour
              </h2>
            </div>
            <p className="text-sm text-[#65716C] max-w-sm leading-relaxed">
              Select a curated occasion below or explore the full itemised catalogue directly
              underneath.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CURATED_GROUPS.map((group) => (
              <div
                key={group.title}
                className="bg-white rounded-[28px] border border-[#E6EAE6] overflow-hidden flex flex-col justify-between group hover:border-[#075346]/40 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[#E6EAE6]">
                  <ResilientImage
                    src={group.image}
                    alt={group.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl font-medium text-[#202D27]">
                      {group.title}
                    </h3>
                    <p className="text-sm text-[#65716C] leading-relaxed">{group.caption}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      selectCategory(group.categories[0]);
                      document
                        .getElementById('catering-catalogue')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-left text-xs font-semibold text-[#075346] hover:text-[#033E35] pt-2 inline-flex items-center gap-1.5"
                  >
                    Filter {group.categories[0]}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Published Notice Policy & Live vs Demo Transparency on Warm Ivory */}
      <section className="bg-[#FCF8F1] pt-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-[28px] border border-[#E6EAE6] p-7 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#202D27]">
              <Clock className="w-4 h-4 text-[#075346]" />
              <span>Published Catering Notice &amp; Cutoff Rules (Australia/Sydney)</span>
            </div>
            <ul className="space-y-2.5 text-sm text-[#65716C] leading-relaxed">
              <li>
                <span className="font-semibold text-[#202D27]">Online Portal Rule:</span> Orders
                should be placed at least {state.policySettings.advanceNoticeDays} day in advance,
                before the {state.policySettings.cutoffHourSydney}:00 (2:00 PM) cutoff on the
                preceding day.
              </li>
              <li>
                <span className="font-semibold text-[#202D27]">Weekend Policy Note:</span> The
                downloadable catering menu also specifies a {state.policySettings.weekendNoticeHours}
                -hour notice period for weekend orders; weekend demo enquiries are automatically
                flagged for manager confirmation.
              </li>
              <li>
                <span className="font-semibold text-[#202D27]">Same-Day Enquiries:</span> Email{' '}
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="underline underline-offset-2 text-[#075346]"
                >
                  {BUSINESS_INFO.email}
                </a>{' '}
                or text{' '}
                <a
                  href={BUSINESS_INFO.sameDayTextHref}
                  className="underline underline-offset-2 text-[#075346]"
                >
                  {BUSINESS_INFO.sameDayTextNumber}
                </a>{' '}
                for live same-day availability.
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#EFC4A2]/35 rounded-[28px] border border-[#EFC4A2] p-7 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#033E35]">
                <Info className="w-4 h-4 text-[#075346]" />
                <span>Live Portal vs. Interactive Preview</span>
              </div>
              <p className="text-sm text-[#202D27]/85 leading-relaxed">
                “Order Online” opens The Wooden Whisk’s official catering portal. “Plan Your
                Catering” and the AI Assistant run inside this isolated demo workspace without
                placing real orders.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/catering/enquiry"
                className="px-5 py-2.5 rounded-full bg-[#075346] text-[#FCF8F1] text-xs font-semibold hover:bg-[#033E35] transition-colors"
              >
                Start Demo Enquiry
              </Link>
              <button
                type="button"
                onClick={() =>
                  openConciergeWithPrompt(
                    'Hi, I need morning tea catering for 20 guests next Friday with vegetarian options.'
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-[#E6EAE6] text-[#202D27] text-xs font-semibold hover:border-[#075346]"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#075346]" />
                Ask AI Assistant
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full Catering Catalogue */}
      <section
        id="catering-catalogue"
        className="bg-[#FCF8F1] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
                Verified Catalogue &amp; Estimates
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#202D27] mt-1.5">
                Full Catering Menu
              </h2>
            </div>
            <span className="font-mono text-xs text-[#65716C] tabular-nums">
              Showing {visibleProducts.length} items
            </span>
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-2 bg-white p-3 rounded-2xl border border-[#E6EAE6]">
            <button
              type="button"
              onClick={() => selectCategory('All')}
              className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                activeCategory === 'All'
                  ? 'bg-[#075346] text-[#FCF8F1]'
                  : 'text-[#65716C] hover:bg-[#F3EDE3] hover:text-[#202D27]'
              }`}
            >
              All Categories
            </button>
            {CATERING_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => selectCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-[#075346] text-[#FCF8F1]'
                    : 'text-[#65716C] hover:bg-[#F3EDE3] hover:text-[#202D27]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-[26px] border border-[#E6EAE6] overflow-hidden flex flex-col justify-between hover:border-[#075346]/45 transition-colors group"
              >
                {product.image && (
                  <div className="aspect-[16/10] w-full border-b border-[#E6EAE6] overflow-hidden">
                    <ResilientImage
                      src={product.image}
                      alt={product.name}
                      fallbackTitle={product.name}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-editorial text-2xl font-medium text-[#202D27]">
                        {product.name}
                      </h3>
                      <span className="font-mono text-sm font-semibold text-[#075346] tabular-nums shrink-0">
                        {formatAud(product.unitPriceAud)}
                      </span>
                    </div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#65716C] font-semibold">
                      {product.category} · {product.unitLabel}
                      {product.minQuantity > 1 ? ` · Min ${product.minQuantity}` : ''}
                      {product.multipleOf ? ` · Multiples of ${product.multipleOf}` : ''}
                    </p>
                    <p className="text-sm text-[#65716C] leading-relaxed">{product.description}</p>
                  </div>

                  <div className="pt-4 border-t border-[#E6EAE6] flex items-center justify-between text-xs">
                    <span className="text-[#65716C]">
                      {product.isVerifiedPrice
                        ? 'Verified catalog snapshot'
                        : 'Illustrative demo estimate'}
                    </span>
                    <Link
                      to={`/catering/enquiry?add=${product.id}`}
                      className="font-semibold text-[#075346] hover:text-[#033E35] transition-colors inline-flex items-center gap-1"
                    >
                      Add to Demo Enquiry
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Forest-Green Catering Conversion Block */}
      <section className="bg-[#033E35] text-[#FCF8F1] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Guided Planning &amp; Live Ordering
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium leading-[1.06] text-balance">
              Planning Something Special? We&apos;d love to help you bring it together.
            </h2>
            <p className="text-base text-[#FCF8F1]/80 leading-relaxed max-w-xl">
              Use our interactive 4-step demo enquiry form or Catering Concierge to map out
              quantities and Sydney notice rules, or jump straight to the official catering portal.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              to="/catering/enquiry"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors"
            >
              Start Catering Enquiry
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() =>
                openConciergeWithPrompt(
                  'Help me plan a mixed morning tea & lunch spread for 25 guests next Thursday.'
                )
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 border border-white/20 text-[#FCF8F1] text-sm font-medium hover:bg-white/15 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#EFC4A2]" />
              Ask AI Concierge
            </button>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
