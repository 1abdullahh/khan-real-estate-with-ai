import React, { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'Locations', href: '#locations' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Khan Real Estate, I would like to speak with a property consultant.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E0]/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Khan Real Estate Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#141414] text-white transition-colors group-hover:bg-[#242424]">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M5 25V12.5L16 5L27 12.5V25"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 25V16.5H20V25"
                stroke="#C5A059"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-[#141414]">
              {COMPANY_CONFIG.name}
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9E7B36]">
              Pakistan
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main Navigation">
          {NAV_ITEMS.map((item, idx) => (
            <React.Fragment key={item.href}>
              {idx > 0 && (
                <span className="mx-1.5 text-xs text-[#C5A059]/80" aria-hidden="true">
                  •
                </span>
              )}
              <a
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-[#4A4A46] transition-colors hover:bg-[#F5F4F0] hover:text-[#141414]"
              >
                {item.label}
              </a>
            </React.Fragment>
          ))}
        </nav>

        {/* Right CTA & Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-5 py-2.5 text-sm font-semibold text-[#141414] transition-all hover:border-[#141414] hover:bg-[#141414] hover:text-white sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#C5A059]" />
            <span>Contact Us</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E0] text-[#141414] transition-colors hover:bg-[#F5F4F0] md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5E5E0] bg-white px-4 pb-6 pt-4 md:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#141414] transition-colors hover:bg-[#F8F7F4]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-[#C5A059]" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
