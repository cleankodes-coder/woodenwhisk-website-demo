import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PublicLayout } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../../data/businessCatalog';

export const AboutPage: React.FC = () => {
  return (
    <PublicLayout emeraldHero>
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-3.5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
            St Leonards · Sydney
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.03] text-balance max-w-3xl">
            Our Story &amp; Digital Experience Preview
          </h1>
          <p className="text-base text-[#FCF8F1]/85 max-w-2xl leading-relaxed">
            Grounded in warm neighbourhood hospitality on Albany Street, paired with an honest
            exploration of how integrated catering operations can support a growing café.
          </p>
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

      <section className="bg-[#FCF8F1] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.2em] text-[#075346] font-semibold">
              Albany Street Café
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-medium text-[#202D27] leading-tight">
              Coffee, brunch, and workplace catering in the heart of St Leonards.
            </h2>
            <p className="text-sm sm:text-base text-[#65716C] leading-relaxed">
              Located at {BUSINESS_INFO.fullAddress}, The Wooden Whisk serves local residents,
              medical precincts, and corporate offices with all-day café dishes, seasonal specials,
              and specialty coffee beans roasted by{' '}
              <span className="font-semibold text-[#202D27]">{BUSINESS_INFO.coffeeRoaster}</span>.
            </p>
            <p className="text-sm sm:text-base text-[#65716C] leading-relaxed">
              The café already operates live online table booking and food ordering at{' '}
              <a
                href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#075346] hover:text-[#033E35]"
              >
                order.woodenwhisk.com.au
              </a>{' '}
              as well as pre-order catering at{' '}
              <a
                href={BUSINESS_INFO.liveCateringPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 text-[#075346] hover:text-[#033E35]"
              >
                catering.woodenwhisk.com.au
              </a>
              .
            </p>
          </div>

          {/* Arched + overlapping composition matching V3 visual language */}
          <div className="lg:col-span-6 relative pb-10 pr-6">
            <div className="aspect-[3/4] max-w-sm rounded-t-[180px] rounded-b-[28px] overflow-hidden border border-[#E6EAE6] shadow-md">
              <ResilientImage
                src={GENERATED_IMAGES.v3PeachBrunch}
                alt="Seasonal brunch spread at The Wooden Whisk on warm oak tables"
              />
            </div>
            <div className="absolute right-0 bottom-0 w-48 sm:w-56 aspect-[4/3] rounded-[24px] overflow-hidden border-4 border-[#FCF8F1] shadow-xl">
              <ResilientImage
                src={GENERATED_IMAGES.coffeePour}
                alt="Single Origin Roasters coffee preparation at The Wooden Whisk"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#F3EDE3] rounded-[32px] border border-[#E6EAE6] p-8 sm:p-12 space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#075346] font-semibold">
            Prepared by Zavyo AI Studio
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#202D27]">
            Why This Preview Was Built
          </h2>
          <p className="text-sm sm:text-base text-[#65716C] leading-relaxed">
            While The Wooden Whisk’s live ordering portals handle standard checkout items well,
            bespoke catering enquiries, dietary coordination, weekend cutoff checks, staff quote
            drafting, and manager approvals often fall back to manual emails and spreadsheets.
          </p>
          <p className="text-sm sm:text-base text-[#65716C] leading-relaxed">
            This independent preview illustrates how a refined hospitality website can sit cleanly
            alongside the café’s existing ordering links while unifying custom catering enquiries,
            an AI Catering Concierge, quotation approvals, and kitchen prep tracking in one coherent
            workspace.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Link
              to="/demo-guide"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#075346] text-[#FCF8F1] text-sm font-semibold hover:bg-[#033E35] transition-colors"
            >
              Follow the 10-Step Walkthrough
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={BUSINESS_INFO.liveMainWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-[#E6EAE6] bg-white text-[#202D27] text-sm font-semibold hover:border-[#075346]"
            >
              Visit Official Website
              <ArrowUpRight className="w-4 h-4 text-[#075346]" />
            </a>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
