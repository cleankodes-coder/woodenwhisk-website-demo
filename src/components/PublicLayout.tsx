import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessCatalog';

const PUBLIC_NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/catering', label: 'Catering' },
  { to: '/functions', label: 'Functions' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'Our Story' },
  { to: '/contact', label: 'Contact' },
];

export function openConciergeWithPrompt(prompt?: string) {
  window.dispatchEvent(new CustomEvent('open-whisk-concierge', { detail: { prompt } }));
}

interface PublicLayoutProps {
  children: React.ReactNode;
  emeraldHero?: boolean;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  emeraldHero = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isEmeraldBar = emeraldHero && !scrolled && !mobileOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[#FCF8F1] text-[#202D27]">
      {/* Non-sticky Demo Disclosure Strip */}
      <div className="bg-[#033E35] text-[#FCF8F1] text-xs py-2 px-4 sm:px-6 lg:px-8 border-b border-white/10 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <p className="text-[#FCF8F1]/85 tracking-wide">
            Interactive Demo — No Live Business Data · Independent preview by Zavyo AI Studio
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/demo-guide"
              className="text-[#EFC4A2] hover:text-white underline underline-offset-4 transition-colors whitespace-nowrap"
            >
              Demo Guide
            </Link>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <Link
              to="/staff-demo"
              className="text-[#FCF8F1]/90 hover:text-[#EFC4A2] transition-colors whitespace-nowrap"
            >
              Staff Demo
            </Link>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <Link
              to="/manager-demo"
              className="text-[#FCF8F1]/90 hover:text-[#EFC4A2] transition-colors whitespace-nowrap"
            >
              Manager Demo
            </Link>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Editorial Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          isEmeraldBar
            ? 'bg-[#075346] border-b border-white/10 text-[#FCF8F1]'
            : 'bg-[#FCF8F1]/95 backdrop-blur-md border-b border-[#E6EAE6] text-[#202D27]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className={`font-editorial text-2xl sm:text-[28px] font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
              isEmeraldBar ? 'text-[#FCF8F1]' : 'text-[#033E35]'
            }`}
          >
            The Wooden Whisk
          </Link>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[14px] font-medium"
          >
            {PUBLIC_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                    isEmeraldBar
                      ? isActive
                        ? 'border-[#EFC4A2] text-[#EFC4A2] font-semibold'
                        : 'border-transparent text-[#FCF8F1]/85 hover:text-white hover:border-[#EFC4A2]/60'
                      : isActive
                        ? 'border-[#075346] text-[#075346] font-semibold'
                        : 'border-transparent text-[#202D27]/75 hover:text-[#075346] hover:border-[#075346]/45'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={BUSINESS_INFO.liveOrderingAndBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold tracking-wide rounded-full transition-colors whitespace-nowrap shrink-0 ${
                isEmeraldBar
                  ? 'bg-[#EFC4A2] text-[#033E35] hover:bg-[#f4d2b7]'
                  : 'bg-[#075346] text-[#FCF8F1] hover:bg-[#033E35]'
              }`}
            >
              Book a Table
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border transition-colors ${
                isEmeraldBar
                  ? 'border-white/20 text-[#FCF8F1] hover:bg-white/10'
                  : 'border-[#E6EAE6] text-[#033E35] hover:bg-[#F3EDE3]'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E6EAE6] bg-[#FCF8F1] text-[#202D27] px-5 py-6 space-y-4">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3.5 py-3 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#075346] text-[#FCF8F1] font-semibold'
                        : 'text-[#202D27] hover:bg-[#F3EDE3]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="pt-4 border-t border-[#E6EAE6] flex flex-col gap-2.5">
              <a
                href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 text-sm font-semibold text-[#FCF8F1] bg-[#075346] rounded-full"
              >
                Book a Table (Official Portal)
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link
                to="/catering/enquiry"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-full py-2.5 px-4 text-sm font-semibold text-[#033E35] bg-[#EFC4A2] rounded-full"
              >
                Plan Catering Enquiry (Demo)
              </Link>
              <Link
                to="/demo-guide"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center w-full py-2.5 px-4 text-sm font-medium text-[#202D27] border border-[#E6EAE6] bg-white rounded-full"
              >
                10-Step Demo Walkthrough
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Deep Forest-Green Editorial Footer */}
      <footer className="bg-[#033E35] text-[#FCF8F1] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          {/* Oversized Wordmark Row */}
          <div className="pb-12 mb-12 border-b border-white/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#EFC4A2] mb-2 font-medium">
                St Leonards · Sydney
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#FCF8F1]">
                {BUSINESS_INFO.name}
              </h2>
            </div>
            <p className="text-sm text-[#FCF8F1]/80 max-w-md leading-relaxed">
              {BUSINESS_INFO.tagline} Seasonal brunch, espresso roasted by Single Origin Roasters,
              and thoughtful workplace catering on Albany Street.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/12">
            <div className="space-y-3 text-sm">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#EFC4A2] font-semibold font-sans">
                Visit &amp; Contact
              </h3>
              <p className="text-[#FCF8F1]/85 leading-relaxed">
                {BUSINESS_INFO.addressLine1}
                <br />
                {BUSINESS_INFO.addressLine2}
              </p>
              <div className="space-y-1.5 pt-1">
                <p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-[#FCF8F1] hover:text-[#EFC4A2] transition-colors"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-[#FCF8F1] hover:text-[#EFC4A2] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
                <p className="text-xs text-[#FCF8F1]/70">
                  Same-day catering text:{' '}
                  <a href={BUSINESS_INFO.sameDayTextHref} className="underline hover:text-white">
                    {BUSINESS_INFO.sameDayTextNumber}
                  </a>
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="The Wooden Whisk Instagram"
                  className="inline-flex items-center gap-2 text-xs text-[#EFC4A2] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                  <span>{BUSINESS_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#EFC4A2] font-semibold font-sans mb-4">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FCF8F1]/85">
                <li>
                  <Link to="/menu" className="hover:text-white transition-colors">
                    Café &amp; Brunch Menu
                  </Link>
                </li>
                <li>
                  <Link to="/catering" className="hover:text-white transition-colors">
                    Catering Collection
                  </Link>
                </li>
                <li>
                  <Link to="/catering/enquiry" className="hover:text-white transition-colors">
                    Plan Demo Catering Enquiry
                  </Link>
                </li>
                <li>
                  <Link to="/functions" className="hover:text-white transition-colors">
                    Private Functions
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" className="hover:text-white transition-colors">
                    Visual Gallery
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact &amp; Trading Hours
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#EFC4A2] font-semibold font-sans mb-4">
                Official Live Platforms
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FCF8F1]/85">
                <li>
                  <a
                    href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    Live Table Booking
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#EFC4A2]" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.liveOrderingAndBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    Live Online Food Ordering
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#EFC4A2]" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.liveCateringPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    Live Catering Portal
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#EFC4A2]" />
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.liveMainWebsiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    Official Website
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#EFC4A2]" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#EFC4A2] font-semibold font-sans mb-4">
                Operations Preview
              </h3>
              <ul className="space-y-2.5 text-sm text-[#FCF8F1]/85">
                <li>
                  <Link to="/demo-guide" className="hover:text-white transition-colors">
                    10-Step Demo Walkthrough
                  </Link>
                </li>
                <li>
                  <Link to="/staff-demo" className="hover:text-white transition-colors">
                    Staff Operations Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/manager-demo" className="hover:text-white transition-colors">
                    Manager Approval Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/manager-demo/settings" className="hover:text-white transition-colors">
                    Demo Policy &amp; Architecture
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FCF8F1]/65">
            <p>
              Independent digital experience preview developed by Zavyo AI Studio. Not an official
              Wooden Whisk website.
            </p>
            <p className="shrink-0 font-mono tabular-nums">Australia/Sydney · AUD</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
