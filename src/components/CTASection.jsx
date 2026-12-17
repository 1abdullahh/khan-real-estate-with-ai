import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

export default function CTASection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Khan Real Estate, I would like to discuss my property and investment goals.'
  );

  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#141414] px-6 py-12 text-center shadow-floating sm:rounded-[32px] sm:px-12 sm:py-16 lg:py-20">
          {/* Subtle architectural accent border */}
          <div className="mx-auto max-w-2xl">
            <span className="inline-block rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D8B5]">
              Khan Real Estate Advisory
            </span>
            <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
              Ready to Find Your Next Property?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">
              Let&apos;s help you find the right property for your needs and investment goals.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#141414] transition-all hover:bg-[#F3F2EE]"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 text-[#9E7B36]" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A059] px-7 py-3.5 text-sm font-semibold text-[#141414] transition-all hover:bg-[#D4AF6A]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
