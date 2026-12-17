import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const CORE_SERVICES = [
  'Residential Plots & Verified Residential Files',
  'Commercial Plots & High-Potential Investment Properties',
  'Modern Houses for Sale & Buying/Selling Consultation',
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column matching reference split */}
          <div className="lg:col-span-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7B36]">
              About Khan Real Estate
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-[#141414] sm:text-4xl">
              Your Trusted Partner in Real Estate
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#5C5C58] sm:text-[17px]">
              Khan Real Estate helps clients discover residential and commercial property opportunities
              across Pakistan. From finding the right plot to exploring investment opportunities, we
              aim to make every property decision easier, clearer, and more confident.
            </p>

            <ul className="mt-7 space-y-3.5 border-t border-[#F0EFEA] pt-6">
              {CORE_SERVICES.map((service) => (
                <li
                  key={service}
                  className="flex items-start gap-3 text-sm font-medium text-[#141414]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2A2A2A]"
              >
                <span>Speak With Our Team</span>
                <ArrowRight className="h-4 w-4 text-[#C5A059]" />
              </a>
            </div>
          </div>

          {/* Right Property Image Column */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] bg-[#F3F2EE] shadow-soft">
              <img
                src="/images/bahria-town.jpg"
                alt="Contemporary luxury architectural home courtyard in Lahore"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/25 bg-[#141414]/80 p-4 text-white backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                  Lahore &amp; Nationwide
                </p>
                <p className="mt-1 text-sm font-medium text-white">
                  Focused Advisory in DHA Lahore, Al-Rehman Garden &amp; Bahria Town
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
