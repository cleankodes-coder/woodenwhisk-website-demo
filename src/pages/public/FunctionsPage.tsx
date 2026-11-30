import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MessageSquare, Users } from 'lucide-react';
import { PublicLayout, openConciergeWithPrompt } from '../../components/PublicLayout';
import { ResilientImage } from '../../components/ResilientImage';
import { BUSINESS_INFO, GENERATED_IMAGES } from '../../data/businessCatalog';

export const FunctionsPage: React.FC = () => {
  return (
    <PublicLayout emeraldHero>
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 flex flex-col justify-center space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
              Private Gatherings &amp; Corporate Events
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.03] text-balance">
              Functions &amp; Evening Gatherings on Albany Street.
            </h1>
            <p className="text-base sm:text-lg text-[#FCF8F1]/85 leading-relaxed max-w-xl">
              From team milestones and client receptions to private celebrations, The Wooden Whisk
              offers bespoke canapé menus, grazing boards, sliders, and hospitality staffing upon
              enquiry.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/catering/enquiry"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EFC4A2] text-[#033E35] text-sm font-semibold hover:bg-[#f4d2b7] transition-colors"
              >
                Plan a Function Demo Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  openConciergeWithPrompt(
                    'We are planning a small private function for 30 guests with canapés and sliders.'
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#033E35] border border-white/15 text-[#FCF8F1] text-sm font-medium hover:bg-[#022f28] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#EFC4A2]" />
                Ask Concierge
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 sm:p-6 lg:py-10 lg:pr-8 lg:pl-2 flex items-center">
            <div className="w-full h-full min-h-[340px] lg:min-h-[450px] rounded-[36px] lg:rounded-[48px] overflow-hidden border border-white/15 shadow-2xl">
              <ResilientImage
                src={GENERATED_IMAGES.functionsCanapes}
                alt="Private function table setup with sliders and savoury canapés at The Wooden Whisk"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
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

      <section className="bg-[#FCF8F1] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[4/3] rounded-[36px] overflow-hidden border border-[#E6EAE6]">
            <ResilientImage
              src={GENERATED_IMAGES.grazingPlatter}
              alt="Artisan grazing platter styled for private and corporate functions"
            />
          </div>
          <div className="lg:col-span-6 divide-y divide-[#E6EAE6] border-y border-[#E6EAE6]">
            <div className="py-6 space-y-2">
              <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                Canapés &amp; Warm Sliders
              </h2>
              <p className="text-sm text-[#65716C] leading-relaxed">
                Verified catering favourites including Mini Sausage Rolls (A$2.90), Vegetarian
                Arancini Balls (A$2.90), Mini Quiches (A$4.40), and Grilled Chicken Sliders
                (A$6.90).
              </p>
            </div>
            <div className="py-6 space-y-2">
              <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                Artisan Grazing Boards
              </h2>
              <p className="text-sm text-[#65716C] leading-relaxed">
                Shared medium grazing platters (5–8 people, A$79.00) styled for boardrooms,
                cocktail tables, and informal team celebrations.
              </p>
            </div>
            <div className="py-6 space-y-2">
              <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
                Staffing &amp; Tailored Arrangements
              </h2>
              <p className="text-sm text-[#65716C] leading-relaxed">
                Need hospitality staff or evening service? As noted on the café’s website, email{' '}
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="underline underline-offset-4 text-[#075346] hover:text-[#033E35]"
                >
                  {BUSINESS_INFO.email}
                </a>{' '}
                to discuss function options directly.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#EFC4A2] text-[#202D27] rounded-[32px] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#033E35]">
              <Users className="w-4 h-4 text-[#075346]" />
              <span>Why Functions Trigger Manager Review</span>
            </div>
            <p className="text-sm text-[#202D27]/85 leading-relaxed">
              Evening or weekend functions often involve custom staffing, after-hours handover, and
              varying notice periods (such as the 48-hour weekend note). This workflow flags
              function requests automatically for manager review rather than auto-confirming.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.emailHref}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#033E35] text-[#FCF8F1] text-sm font-semibold shrink-0 hover:bg-[#075346] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#EFC4A2]" />
            Email Real Team ({BUSINESS_INFO.email})
          </a>
        </div>
      </section>
    </PublicLayout>
  );
};
