import React from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../../components/PublicLayout';
import { BUSINESS_INFO } from '../../data/businessCatalog';

export const ContactPage: React.FC = () => {
  return (
    <PublicLayout emeraldHero>
      <section className="relative bg-[#075346] text-[#FCF8F1] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-3">
          <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] font-semibold">
            St Leonards, NSW 2065
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.03]">
            Contact &amp; Location
          </h1>
          <p className="text-sm sm:text-base text-[#FCF8F1]/85 max-w-2xl leading-relaxed">
            Verified contact details for The Wooden Whisk. For real café enquiries or same-day
            catering requests, please contact the business directly using the details below.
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

      <section className="bg-[#FCF8F1] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white rounded-[28px] border border-[#E6EAE6] p-8 sm:p-10 space-y-6">
          <h2 className="font-editorial text-3xl font-medium text-[#202D27]">
            Direct Café &amp; Catering Contacts
          </h2>

          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-4 h-4 text-[#075346] mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-[#202D27]">{BUSINESS_INFO.name}</p>
                <p className="text-[#65716C]">{BUSINESS_INFO.addressLine1}</p>
                <p className="text-[#65716C]">{BUSINESS_INFO.addressLine2}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="w-4 h-4 text-[#075346] mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#075346] font-semibold">
                  Business Phone
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-[#202D27] underline underline-offset-4 hover:text-[#075346]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Mail className="w-4 h-4 text-[#075346] mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#075346] font-semibold">
                  Catering &amp; Sales Email
                </p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="font-semibold text-[#202D27] underline underline-offset-4 hover:text-[#075346]"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <MessageSquare className="w-4 h-4 text-[#075346] mt-1 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#075346] font-semibold">
                  Same-Day Catering Text
                </p>
                <a
                  href={BUSINESS_INFO.sameDayTextHref}
                  className="font-semibold text-[#202D27] underline underline-offset-4 hover:text-[#075346]"
                >
                  {BUSINESS_INFO.sameDayTextNumber}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E6EAE6] flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#075346] text-[#FCF8F1] text-xs font-semibold hover:bg-[#033E35] transition-colors"
            >
              Open in Google Maps
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={BUSINESS_INFO.liveOrderingAndBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#E6EAE6] bg-white text-[#202D27] text-xs font-semibold hover:border-[#075346]"
            >
              Book a Table (Live)
              <ArrowUpRight className="w-3.5 h-3.5 text-[#075346]" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-[28px] border border-[#E6EAE6] p-8 sm:p-10 space-y-6">
            <div className="flex items-center gap-2.5 text-[#202D27]">
              <Clock className="w-4 h-4 text-[#075346]" />
              <h2 className="font-editorial text-3xl font-medium">Trading Hours Snapshots</h2>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#075346] mb-2.5">
                  Live Ordering Portal Snapshot (order.woodenwhisk.com.au)
                </p>
                <ul className="space-y-2 text-[#202D27]/85">
                  {BUSINESS_INFO.hoursSummary.orderingPortalSnapshot.map((h) => (
                    <li
                      key={h.days}
                      className="flex justify-between gap-4 border-b border-[#E6EAE6] pb-2"
                    >
                      <span>{h.days}</span>
                      <span className="font-mono text-xs tabular-nums text-[#65716C]">
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[#075346] mb-2.5">
                  Main Website Snapshot (woodenwhisk.com.au)
                </p>
                <ul className="space-y-2 text-[#202D27]/85">
                  {BUSINESS_INFO.hoursSummary.mainWebsiteSnapshot.map((h) => (
                    <li
                      key={h.days}
                      className="flex justify-between gap-4 border-b border-[#E6EAE6] pb-2"
                    >
                      <span>{h.days}</span>
                      <span className="font-mono text-xs tabular-nums text-[#65716C]">
                        {h.hours}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#65716C] leading-relaxed">
                Published hours differ slightly between the main site and ordering portal; please
                verify evening or Monday trading directly with the café.
              </p>
            </div>
          </div>

          <div className="bg-[#EFC4A2] rounded-[28px] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#033E35]">
                Testing the Catering Operations Preview?
              </p>
              <p className="text-xs text-[#202D27]/80 mt-1">
                Submit a simulated catering enquiry without sending real messages to the café.
              </p>
            </div>
            <Link
              to="/catering/enquiry"
              className="px-5 py-2.5 rounded-full bg-[#033E35] text-[#FCF8F1] text-xs font-semibold shrink-0 text-center hover:bg-[#075346] transition-colors"
            >
              Demo Enquiry
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
