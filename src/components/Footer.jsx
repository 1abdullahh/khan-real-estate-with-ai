import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';

export default function Footer({ onSelectLocation }) {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Khan Real Estate, I am reaching out from your website.'
  );

  return (
    <footer className="bg-[#141414] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Branding Column */}
          <div className="lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white">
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
              <div>
                <span className="font-display block text-lg font-bold tracking-tight text-white">
                  {COMPANY_CONFIG.name}
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
                  Pakistan
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {COMPANY_CONFIG.description}
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C5A059]/50 bg-[#C5A059]/10 px-5 py-2.5 text-xs font-semibold text-[#E8D8B5] transition-colors hover:bg-[#C5A059] hover:text-[#141414]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#properties" className="transition-colors hover:text-white">
                  Properties
                </a>
              </li>
              <li>
                <a href="#locations" className="transition-colors hover:text-white">
                  Locations
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Popular Locations */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Popular Locations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLocation('DHA Lahore')}
                  className="text-left transition-colors hover:text-white"
                >
                  DHA Lahore
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLocation('Al-Rehman Garden')}
                  className="text-left transition-colors hover:text-white"
                >
                  Al-Rehman Garden Lahore
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLocation('Bahria Town Lahore')}
                  className="text-left transition-colors hover:text-white"
                >
                  Bahria Town Lahore
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectLocation('All')}
                  className="text-left transition-colors hover:text-white"
                >
                  Other Popular Areas in Pakistan
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C5A059]">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>{COMPANY_CONFIG.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>{COMPANY_CONFIG.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>{COMPANY_CONFIG.emailDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>{COMPANY_CONFIG.addressDisplay}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row">
          <p>© {COMPANY_CONFIG.copyrightYear} {COMPANY_CONFIG.name}. All Rights Reserved.</p>
          <p>Sample property prices shown are illustrative demo figures.</p>
        </div>
      </div>
    </footer>
  );
}
