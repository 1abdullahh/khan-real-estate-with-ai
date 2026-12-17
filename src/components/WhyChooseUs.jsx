import React from 'react';
import {
  Award,
  Briefcase,
  Compass,
  FileCheck2,
  Handshake,
  TrendingUp,
} from 'lucide-react';

const STRENGTHS = [
  {
    icon: Compass,
    title: 'Trusted Property Guidance',
    description:
      'Clear, research-backed advice tailored to homeowners, overseas Pakistanis, and long-term property buyers.',
  },
  {
    icon: Award,
    title: 'Prime Location Expertise',
    description:
      'Deep on-ground market knowledge across DHA Lahore, Al-Rehman Garden, Bahria Town Lahore, and high-growth sectors.',
  },
  {
    icon: FileCheck2,
    title: 'Transparent Dealings',
    description:
      'Straightforward documentation checks, clear pricing breakdowns, and honest market comparisons at every step.',
  },
  {
    icon: Briefcase,
    title: 'Professional Consultation',
    description:
      'Dedicated advisory for residential plots, commercial plots, ready homes, and residential files.',
  },
  {
    icon: TrendingUp,
    title: 'Investment Opportunities',
    description:
      'Identify high-appreciation sectors and balanced entry points aligned with your capital timeline.',
  },
  {
    icon: Handshake,
    title: 'Customer-Focused Services',
    description:
      'Responsive communication from first site visit and negotiation through final transfer completion.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F8F7F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7B36]">
            The Khan Real Estate Advantage
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
            Why Choose Khan Real Estate?
          </h2>
          <p className="mt-3 text-base text-[#5C5C58]">
            Built on credibility, market precision, and client-first consultation across Pakistan&apos;s
            leading residential and commercial developments.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STRENGTHS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-[#E5E5E0] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/60 hover:shadow-soft"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C5A059]/12 text-[#9E7B36] transition-colors group-hover:bg-[#141414] group-hover:text-[#C5A059]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-[#141414]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C58]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
