import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  ChefHat,
  Clock,
  Coffee,
  MapPin,
  MessageSquare,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PublicLayout, openConciergeWithPrompt } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { useDemo } from '../../context/DemoContext';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../../data/businessCatalog';

const EXPERIENCE_TILES = [
  {
    title: 'Café & Brunch',
    subtitle: 'All-day sourdough plates, seasonal specials & Single Origin pours.',
    to: '/menu',
    image: GENERATED_IMAGES.heroCafe,
    alt: 'Warm oak tables and specialty brunch dishes inside The Wooden Whisk',
  },
  {
    title: 'Corporate Catering',
    subtitle: 'Halved gourmet wraps, point sandwiches & executive lunch spreads.',
    to: '/catering',
    image: GENERATED_IMAGES.wrapsPlatters,
    alt: 'Executive boardroom lunch wraps and sandwich platters',
  },
  {
    title: 'Morning Tea & Lunch',
    subtitle: 'Mini croissants, savoury pastries, mini quiches & granola cups.',
    to: '/catering',
    image: GENERATED_IMAGES.morningTea,
    alt: 'Corporate morning tea pastry and mini quiche catering spread',
  },
  {
    title: 'Catering & Functions',
    subtitle: 'Artisan grazing platters, grilled sliders & private event service.',
    to: '/functions',
    image: GENERATED_IMAGES.functionsCanapes,
    alt: 'Evening gathering table with sliders and warm savoury canapés',
  },
];

const CURATED_COLLECTIONS = [
  {
    title: 'Morning Tea',
    rate: 'From A$3.50 / piece',
    note: 'Assorted Morning Tea Savoury & Sweet boxes, mini croissants and mini quiches.',
    image: GENERATED_IMAGES.morningTea,
    category: 'Morning Tea Savoury',
  },
  {
    title: 'Sandwiches & Wraps',
    rate: 'A$13.50 – A$14.50',
    note: 'Chicken avocado, roasted pumpkin & haloumi, smoked salmon wraps in packs of 10.',
    image: GENERATED_IMAGES.wrapsPlatters,
    category: 'Assorted Wraps',
  },
  {
    title: 'Grazing Platters',
    rate: 'A$79.00 / platter',
    note: 'Abundant medium oak-inspired grazing boards serving 5–8 guests.',
    image: GENERATED_IMAGES.grazingPlatter,
    category: 'Grazing Platters',
  },
  {
    title: 'Savoury Catering',
    rate: 'From A$2.90 / piece',
    note: 'Mini sausage rolls, vegetarian arancini balls and grilled chicken sliders.',
    image: GENERATED_IMAGES.v3SignaturePlatter,
    category: 'Canapés',
  },
  {
    title: 'Sweet Catering',
    rate: 'From A$4.50 / piece',
    note: 'House-style banana bread slices, mini yoghurt granola cups & sweet boxes.',
    image: GENERATED_IMAGES.briocheSweet,
    category: 'Morning Tea Sweet',
  },
  {
    title: 'Beverages',
    rate: 'From A$5.50 / bottle',
    note: 'Single Origin Roasters coffee dispensers (serves ~10) & cold-pressed juices.',
    image: GENERATED_IMAGES.v3CanapesBeverages,
    category: 'Drinks',
  },
];

const WHY_PILLARS = [
  {
    num: '01',
    title: 'Thoughtful Catering',
    desc: 'Structured around real workplace timings, boardroom portions, and clear dietary labelling.',
    icon: Sparkles,
  },
  {
    num: '02',
    title: 'Freshly Prepared Food',
    desc: 'Crafted from the same kitchen behind our St Leonards brunch menu and Surry Hills coffee bar.',
    icon: ChefHat,
  },
  {
    num: '03',
    title: 'Flexible Enquiries',
    desc: 'Pair standard catalogue selections with custom manager-reviewed requests and guidance.',
    icon: CalendarCheck,
  },
  {
    num: '04',
    title: 'Food for Gatherings',
    desc: 'From 6-person morning briefings to team celebrations, arranged for delivery or collection.',
    icon: UtensilsCrossed,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: '01',
    title: 'Explore Your Options',
    desc: 'Browse our verified café dishes, morning tea selections, wraps, grazing platters and beverage dispensers.',
  },
  {
    num: '02',
    title: 'Tell Us About Your Event',
    desc: 'Share your Sydney event date, service time, guest count and dietary preferences via our guided form or concierge.',
  },
  {
    num: '03',
    title: 'Review Your Catering Request',
    desc: 'Staff prepare a clear itemised quotation draft while managers verify notice cutoffs and custom details.',
  },
  {
    num: '04',
    title: 'Arrange the Details',
    desc: 'Confirm collection from Albany Street or delivery schedules cleanly before kitchen prep begins.',
  },
];

export const HomePage: React.FC = () => {
  const { markWalkthroughStep } = useDemo();

  useEffect(() => {
    markWalkthroughStep('visitedHome');
  }, [markWalkthroughStep]);

  return (
    <PublicLayout emeraldHero>
      {/* SECTION 2 — SHOWSTOPPING SPLIT HERO (Emerald Left / Editorial Food Photography Right) */}
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[620px] lg:min-h-[84vh]">
          {/* Left Emerald Editorial Column (~48%) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-14 sm:py-20 flex flex-col justify-between gap-10 relative z-10"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#EFC4A2] font-semibold">
                  St Leonards · Shop 7 &amp; 8, Albany Street
                </p>
                <div className="w-14 h-px bg-[#D5A46A]/60" />
              </div>

              {/* Subtle Circular Editorial Ornament */}
              <svg
                viewBox="0 0 100 100"
                className="w-16 h-16 text-[#EFC4A2]/80 hidden sm:block shrink-0"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.25"
                  strokeWidth="0.75"
                />
                <circle cx="50" cy="50" r="3.5" fill="currentColor" fillOpacity="0.85" />
                <text
                  fill="currentColor"
                  fontSize="8.5"
                  letterSpacing="2.4"
                  fontWeight="600"
                >
                  <textPath href="#heroStampCircle" startOffset="0%">
                    ST LEONARDS • CAFÉ &amp; CATERING •
                  </textPath>
                </text>
              </svg>
            </div>

            <div className="space-y-6 my-auto">
              <h1
                className="font-editorial font-medium leading-[0.95] tracking-tight text-balance text-[#FCF8F1]"
                style={{ fontSize: 'clamp(3rem, 5.4vw, 5.75rem)' }}
              >
                Beautiful Food.
                <br />
                <span className="italic font-normal text-[#EFC4A2]">Thoughtfully</span> Shared.
              </h1>

              <p className="text-base sm:text-lg text-[#FCF8F1]/85 leading-relaxed max-w-lg">
                From memorable brunches to beautifully prepared catering, discover good food and
                warm hospitality in St Leonards.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to="/catering"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors whitespace-nowrap"
                >
                  Explore Catering
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FCF8F1]/35 text-[#FCF8F1] text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Book a Table
                  <ArrowUpRight className="w-4 h-4 text-[#EFC4A2]" />
                </a>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/12 text-xs text-[#FCF8F1]/75">
              <span>Coffee roasted by {BUSINESS_INFO.coffeeRoaster}</span>
              <Link
                to="/menu"
                className="inline-flex items-center gap-1.5 text-[#EFC4A2] hover:text-white font-medium"
              >
                View Café Menu <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>

          {/* Right Full-Bleed Food Photography Column (~52%) */}
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full">
            <div className="h-full w-full lg:rounded-bl-[96px] overflow-hidden border-l border-white/10 relative">
              <ResilientImage
                src={GENERATED_IMAGES.v3HeroTable}
                alt="Warmly lit Australian catering spread with artisan savoury tartlets, flaky pastries and fresh greenery"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#033E35]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Soft Organic Curve Transition into Warm Ivory */}
        <div className="w-full overflow-hidden leading-none bg-[#075346]">
          <svg
            viewBox="0 0 1440 48"
            className="w-full h-7 sm:h-11 block text-[#FCF8F1]"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M0,48 L0,20 C360,48 1080,0 1440,28 L1440,48 Z"
            />
          </svg>
        </div>
      </section>

      {/* SECTION 3 — EDITORIAL INTRODUCTION (Warm Ivory Asymmetric Story) */}
      <section className="bg-[#FCF8F1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetric Arch & Inset Photography */}
          <div className="lg:col-span-6 relative pb-10 sm:pb-14 pr-6 sm:pr-12">
            <div className="aspect-[3/4] max-w-md rounded-t-full rounded-b-2xl overflow-hidden border border-[#E6EAE6]">
              <ResilientImage
                src={GENERATED_IMAGES.v3PeachBrunch}
                alt="Poached free-range eggs on seeded sourdough with smashed avocado beside a speckled stoneware flat white"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-44 sm:w-60 aspect-[4/3] rounded-2xl overflow-hidden border-4 border-[#FCF8F1] shadow-xl">
              <ResilientImage
                src={GENERATED_IMAGES.coffeePour}
                alt="Specialty espresso and tiramisu affogato crafted with Single Origin Roasters coffee"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
              Neighbourhood Hospitality · St Leonards
            </p>
            <h2
              className="font-editorial font-medium text-[#202D27] leading-[1.04] text-balance"
              style={{ fontSize: 'clamp(2.35rem, 4vw, 3.75rem)' }}
            >
              A Little More Than Your Everyday Café.
            </h2>
            <div className="space-y-4 text-[#202D27]/85 text-base sm:text-[17px] leading-relaxed">
              <p>
                On Albany Street in St Leonards, The Wooden Whisk brings together seasonal Australian
                brunch plates, specialty coffee roasted by{' '}
                <span className="font-semibold text-[#075346]">{BUSINESS_INFO.coffeeRoaster}</span>,
                and curated catering prepared for teams and gatherings.
              </p>
              <p className="text-[#65716C] text-base leading-relaxed">
                Drop in for weekend brunch or a quick espresso, reserve a table online, or use our
                integrated catering planner to organise morning teas, executive lunches, and custom
                function requests.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E6EAE6] flex flex-wrap items-center gap-6">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#075346] hover:text-[#033E35] transition-colors"
              >
                Read Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#65716C] hover:text-[#202D27] transition-colors"
              >
                Explore Café Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — CATERING & DINING EXPERIENCES (Large Photographic Arched/Editorial Tiles) */}
      <section className="bg-[#F3EDE3] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-y border-[#E6EAE6]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
                Café &amp; Catering Offerings
              </p>
              <h2
                className="font-editorial font-medium text-[#202D27] leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
              >
                From Morning Espresso to Shared Grazing Tables
              </h2>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#65716C] leading-relaxed">
              Four distinct hospitality pathways grounded in our verified St Leonards café kitchen
              and workplace catering menu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {EXPERIENCE_TILES.map((tile, idx) => (
              <Link
                key={tile.title}
                to={tile.to}
                className={`group relative overflow-hidden rounded-3xl border border-[#E6EAE6] bg-[#033E35] block ${
                  idx % 2 === 1 ? 'md:mt-8' : ''
                }`}
              >
                <div className="aspect-[16/11] w-full overflow-hidden">
                  <ResilientImage
                    src={tile.image}
                    alt={tile.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#033E35]/90 via-[#033E35]/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex items-end justify-between gap-4 text-[#FCF8F1]">
                  <div className="space-y-1.5 max-w-md">
                    <h3 className="font-editorial text-3xl sm:text-4xl font-medium">
                      {tile.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#FCF8F1]/85 leading-relaxed">
                      {tile.subtitle}
                    </p>
                  </div>
                  <span className="w-11 h-11 rounded-full bg-[#EFC4A2] text-[#033E35] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — SIGNATURE CATERING FEATURE (Deep Forest Green Asymmetric Highlight) */}
      <section className="bg-[#033E35] text-[#FCF8F1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Signature Workplace &amp; Event Catering
            </p>
            <h2
              className="font-editorial font-medium leading-[1.02] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 4.4vw, 4.25rem)' }}
            >
              Good Food Makes Every Gathering Better.
            </h2>
            <p className="text-base text-[#FCF8F1]/85 leading-relaxed max-w-xl">
              From Assorted Morning Tea Savoury boxes, flaky mini croissants, and halved wraps to
              abundant oak-inspired Grazing Platters, every catering order is freshly arranged for
              St Leonards offices, clinics, and private celebrations.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/catering"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors"
              >
                Discover Catering
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/catering/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FCF8F1]/30 text-[#FCF8F1] text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Plan Your Catering
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-t-[140px] rounded-b-3xl overflow-hidden border border-[#D5A46A]/35 aspect-[4/3]">
              <ResilientImage
                src={GENERATED_IMAGES.v3SignaturePlatter}
                alt="Abundant grazing platter with mini croissants, vegetarian arancini, burrata and seasonal fruit on dark forest linen"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — CURATED MENU COLLECTION (6 Verified Categories) */}
      <section className="bg-[#FCF8F1] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
              Verified Menu Categories
            </p>
            <h2
              className="font-editorial font-medium text-[#202D27] leading-tight"
              style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
            >
              Curated Catering Collection
            </h2>
          </div>
          <Link
            to="/catering"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#075346] hover:text-[#033E35]"
          >
            Browse full catering catalogue
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CURATED_COLLECTIONS.map((col) => (
            <Link
              key={col.title}
              to={`/catering?category=${encodeURIComponent(col.category)}`}
              className="group bg-white rounded-2xl border border-[#E6EAE6] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#075346]/45"
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-[#E6EAE6]">
                <ResilientImage
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-editorial text-2xl sm:text-[26px] font-medium text-[#202D27]">
                      {col.title}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-[#075346] tabular-nums shrink-0">
                      {col.rate}
                    </span>
                  </div>
                  <p className="text-sm text-[#65716C] leading-relaxed">{col.note}</p>
                </div>
                <span className="pt-3 text-xs font-semibold text-[#075346] inline-flex items-center gap-1.5 group-hover:gap-2 transition-all">
                  Explore selection <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 7 — WHY THE WOODEN WHISK (Ivory-White Editorial Pillars) */}
      <section className="bg-white border-y border-[#E6EAE6] py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
              Hospitality Principles
            </p>
            <h2
              className="font-editorial font-medium text-[#202D27] leading-tight text-balance"
              style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.35rem)' }}
            >
              Crafted for Everyday Tables and Seamless Workplace Catering
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#E6EAE6] pt-10">
            {WHY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.num} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#D5A46A] tracking-widest">
                      {pillar.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#075346]" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-editorial text-2xl font-medium text-[#202D27]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#65716C] leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 — HOW CATERING WORKS (Peach #EFC4A2 High-Contrast Showcase) */}
      <section className="bg-[#EFC4A2] text-[#033E35] py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-[#033E35]/80 font-semibold">
                Guided Demo Workflow
              </p>
              <h2
                className="font-editorial font-medium leading-[1.05] text-balance"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)' }}
              >
                How Catering Works
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/catering/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#033E35] text-[#FCF8F1] text-sm font-semibold hover:bg-[#075346] transition-colors"
              >
                Plan Your Catering
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/demo-guide"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#033E35]/30 text-[#033E35] text-sm font-semibold hover:bg-white/25 transition-colors"
              >
                10-Step Guide
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#033E35]/20 pt-10">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <div key={step.num} className="space-y-3">
                <span className="font-mono text-2xl font-semibold text-[#033E35] block">
                  {step.num}
                </span>
                <h3 className="font-editorial text-2xl font-medium text-[#033E35]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#202D27]/85 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — EDITORIAL PHOTOGRAPHY FEATURE (Two Large Overlapping Panels) */}
      <section className="bg-[#FCF8F1] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative group rounded-3xl overflow-hidden border border-[#E6EAE6]">
            <div className="aspect-[4/3]">
              <ResilientImage
                src={GENERATED_IMAGES.brunchSpread}
                alt="Seasonal brunch spread at The Wooden Whisk"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#033E35]/85 via-[#033E35]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-[#FCF8F1] flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#EFC4A2] font-semibold">
                  Daily Dine-In &amp; Takeaway
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl font-medium mt-1">
                  Café &amp; Brunch
                </h3>
              </div>
              <Link
                to="/menu"
                className="px-4 py-2.5 rounded-full bg-[#FCF8F1] text-[#033E35] text-xs font-semibold hover:bg-[#EFC4A2] transition-colors shrink-0"
              >
                Explore Menu
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 lg:-ml-12 lg:mt-14 relative z-10 group rounded-3xl overflow-hidden border-4 border-[#FCF8F1] shadow-2xl">
            <div className="aspect-[4/3]">
              <ResilientImage
                src={GENERATED_IMAGES.v3CanapesBeverages}
                alt="Curated office catering spread with sliders, arancini, wraps, coffee and cold-pressed juice"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#033E35]/85 via-[#033E35]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-[#FCF8F1] flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#EFC4A2] font-semibold">
                  Offices &amp; Milestones
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl font-medium mt-1">
                  Catering &amp; Gatherings
                </h3>
              </div>
              <Link
                to="/catering"
                className="px-4 py-2.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-xs font-semibold hover:bg-[#f4d2b7] transition-colors shrink-0"
              >
                Explore Catering
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — GALLERY MOSAIC (Soft Cream Asymmetric Crops) */}
      <section className="bg-[#F3EDE3] border-y border-[#E6EAE6] py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#075346] font-semibold">
                Visual Preview
              </p>
              <h2
                className="font-editorial font-medium text-[#202D27]"
                style={{ fontSize: 'clamp(2.25rem, 3.6vw, 3.25rem)' }}
              >
                Inside The Wooden Whisk
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#075346] hover:text-[#033E35]"
            >
              View full gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-6 aspect-[4/3] md:aspect-auto md:min-h-[380px] rounded-2xl overflow-hidden border border-[#E6EAE6]">
              <ResilientImage
                src={GENERATED_IMAGES.cafeInteriorPortrait}
                alt="Sunlit interior shelving, ceramic cups and dining table at The Wooden Whisk"
                className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
              />
            </div>
            <div className="md:col-span-6 grid grid-cols-2 gap-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6EAE6]">
                <ResilientImage
                  src={GENERATED_IMAGES.sourdoughBrunch}
                  alt="Classic Smash Avo with poached free-range eggs and dukkah on toasted sourdough"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6EAE6]">
                <ResilientImage
                  src={GENERATED_IMAGES.grazingPlatter}
                  alt="Artisanal grazing platter with cheeses, fruit and vegetarian arancini"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6EAE6]">
                <ResilientImage
                  src={GENERATED_IMAGES.briocheSweet}
                  alt="Thick-cut brioche French toast topped with fresh berries"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E6EAE6]">
                <ResilientImage
                  src={GENERATED_IMAGES.coffeePour}
                  alt="Single Origin Roasters flat white latte art and tiramisu affogato"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — CONTACT, VISIT & CONCIERGE INVITATION */}
      <section className="bg-[#FCF8F1] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Verified Location & Snapshot Hours Card */}
          <div className="lg:col-span-6 bg-white rounded-3xl border border-[#E6EAE6] p-8 sm:p-10 space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#075346] font-semibold">
                  St Leonards Café
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#202D27] mt-1">
                  Visit Us on Albany Street
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#202D27]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#075346] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#202D27]">{BUSINESS_INFO.addressLine1}</p>
                    <p className="text-[#65716C]">{BUSINESS_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#075346] shrink-0 mt-1" />
                  <div className="space-y-1">
                    <p>
                      Café:{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-[#202D27] underline underline-offset-4 hover:text-[#075346]"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      Email:{' '}
                      <a
                        href={BUSINESS_INFO.emailHref}
                        className="font-semibold text-[#202D27] underline underline-offset-4 hover:text-[#075346]"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </p>
                    <p className="text-xs text-[#65716C]">
                      Same-day catering text:{' '}
                      <a
                        href={BUSINESS_INFO.sameDayTextHref}
                        className="underline underline-offset-2"
                      >
                        {BUSINESS_INFO.sameDayTextNumber}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-[#E6EAE6]">
                  <Clock className="w-4 h-4 text-[#075346] shrink-0 mt-1" />
                  <div className="space-y-2.5 w-full">
                    <p className="font-semibold text-[#202D27]">
                      Published Trading Snapshot (Ordering Portal)
                    </p>
                    <ul className="space-y-1.5 text-xs text-[#65716C]">
                      {BUSINESS_INFO.hoursSummary.orderingPortalSnapshot.map((row) => (
                        <li key={row.days} className="flex justify-between gap-4">
                          <span>{row.days}</span>
                          <span className="font-mono tabular-nums text-[#202D27]">{row.hours}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-[11px] text-[#65716C] leading-relaxed">
                      Main site snapshot also notes Mon–Sat 6:30 am – 3:00 pm &amp; Wed–Sat dinner
                      5:30 pm – 9:00 pm. Confirm live trading hours before visiting.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#075346] text-[#FCF8F1] text-xs font-semibold hover:bg-[#033E35] transition-colors"
              >
                Google Maps Directions <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E6EAE6] text-[#202D27] text-xs font-semibold hover:border-[#075346] transition-colors"
              >
                Book a Table <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Deep Emerald Concierge & Operations Preview Card */}
          <div className="lg:col-span-6 bg-[#075346] text-[#FCF8F1] rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EFC4A2] font-semibold">
                <Coffee className="w-4 h-4" />
                <span>AI Catering Concierge &amp; Demo Console</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium leading-tight text-balance">
                Planning an office morning tea or boardroom lunch?
              </h2>
              <p className="text-sm sm:text-base text-[#FCF8F1]/85 leading-relaxed">
                Ask the Wooden Whisk Catering Concierge to recommend verified menu items for your
                headcount, estimate AUD totals, and route a demonstration enquiry straight into the
                Staff and Manager dashboards.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  openConciergeWithPrompt(
                    'Hi, I need morning tea catering for 20 people next Friday with vegetarian options.'
                  )
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Ask AI Catering Concierge
              </button>
              <Link
                to="/demo-guide"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#FCF8F1]/30 text-[#FCF8F1] text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Start 10-Step Demo Guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
