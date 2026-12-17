import React from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Search,
  SlidersHorizontal,
  Tag,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

const PURPOSE_TABS = ['All', 'Residential', 'Commercial', 'Plots & Files'];

const QUICK_FILTERS = [
  {
    label: '5 Marla DHA Lahore',
    filters: { purpose: 'All', category: 'Residential Plot', location: 'DHA Lahore', priceRange: 'All', query: '5 Marla' },
  },
  {
    label: 'Al-Rehman Garden Houses',
    filters: { purpose: 'Residential', category: 'House for Sale', location: 'Al-Rehman Garden', priceRange: 'All', query: '' },
  },
  {
    label: '1 Kanal Bahria Town',
    filters: { purpose: 'All', category: 'Residential Plot', location: 'Bahria Town Lahore', priceRange: 'All', query: '1 Kanal' },
  },
  {
    label: 'DHA Commercial Plots',
    filters: { purpose: 'Commercial', category: 'Commercial Plot', location: 'DHA Lahore', priceRange: 'All', query: '' },
  },
];

export default function Hero({ filters, onFilterChange, onSearchSubmit, onQuickFilter }) {
  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Khan Real Estate, I am interested in exploring properties in Lahore.'
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="home" className="bg-white pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Hero Header matching reference composition */}
        <div className="grid grid-cols-1 items-end gap-6 pb-8 lg:grid-cols-12 lg:gap-10 lg:pb-10">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#C5A059]" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#4A4A46]">
                DHA Lahore • Al-Rehman Garden • Bahria Town
              </span>
            </div>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-[#141414] sm:text-5xl lg:text-[3.5rem]">
              Find Your Dream Property with{' '}
              <span className="text-[#141414]">Khan Real Estate</span>
            </h1>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:pb-1">
            <p className="text-base leading-relaxed text-[#5C5C58] sm:text-[17px]">
              Discover premium residential and commercial properties in Pakistan&apos;s most
              sought-after locations.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#properties"
                className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2A2A2A]"
              >
                <span>Explore Properties</span>
                <ArrowRight className="h-4 w-4 text-[#C5A059]" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#D8D6CF] bg-white px-6 py-3 text-sm font-semibold text-[#141414] transition-all hover:border-[#C5A059] hover:bg-[#F8F7F4]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A059]" />
                <span>Contact on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Architectural Image + Floating Folder-Tabbed Search Interface */}
        <div className="relative overflow-hidden rounded-[26px] bg-[#141414] shadow-soft sm:rounded-[32px]">
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/8.2]">
            <img
              src="/images/hero-house.jpg"
              alt="Luxury contemporary Pakistani residence featured by Khan Real Estate"
              className="h-full w-full object-cover object-center"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-[#141414]/20 to-transparent" />
          </div>

          {/* Floating Tabbed Search Bar (Reference-Inspired Layout) */}
          <div className="relative z-10 -mt-12 px-3 pb-5 sm:absolute sm:inset-x-0 sm:bottom-6 sm:mt-0 sm:px-6 sm:pb-0 lg:bottom-8 lg:px-10">
            <div className="mx-auto max-w-5xl">
              {/* Folder Tabs */}
              <div className="inline-flex rounded-t-2xl bg-white/95 px-2 pt-2 backdrop-blur-sm">
                {PURPOSE_TABS.map((tab) => {
                  const active = filters.purpose === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => onFilterChange('purpose', tab)}
                      className={`rounded-t-xl px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                        active
                          ? 'bg-white text-[#141414] shadow-sm'
                          : 'text-[#6E6E6A] hover:text-[#141414]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Main Search Form Bar */}
              <form
                onSubmit={handleSubmit}
                className="rounded-b-2xl rounded-tr-2xl bg-white p-3 shadow-floating sm:p-3.5"
                aria-label="Property Search Form"
              >
                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12 md:items-center md:gap-3">
                  {/* Property Type */}
                  <div className="relative md:col-span-3">
                    <label
                      htmlFor="hero-property-type"
                      className="mb-1 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6A]"
                    >
                      <SlidersHorizontal className="h-3 w-3 text-[#C5A059]" />
                      Property Type
                    </label>
                    <div className="relative">
                      <select
                        id="hero-property-type"
                        value={filters.category}
                        onChange={(e) => onFilterChange('category', e.target.value)}
                        style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                        className="w-full appearance-none rounded-xl bg-[#F8F7F4] py-2.5 pl-3 pr-8 text-sm font-medium text-[#141414] transition-colors focus:bg-[#F3F2EE] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40"
                      >
                        <option value="All">All Property Types</option>
                        <option value="Residential Plot">Residential Plot</option>
                        <option value="Commercial Plot">Commercial Plot</option>
                        <option value="House for Sale">House for Sale</option>
                        <option value="Residential File">Residential File</option>
                        <option value="Investment Property">Investment Property</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6A]" />
                    </div>
                  </div>

                  {/* Location */}
                  <div className="relative md:col-span-3">
                    <label
                      htmlFor="hero-location"
                      className="mb-1 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6A]"
                    >
                      <MapPin className="h-3 w-3 text-[#C5A059]" />
                      Location
                    </label>
                    <div className="relative">
                      <select
                        id="hero-location"
                        value={filters.location}
                        onChange={(e) => onFilterChange('location', e.target.value)}
                        style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                        className="w-full appearance-none rounded-xl bg-[#F8F7F4] py-2.5 pl-3 pr-8 text-sm font-medium text-[#141414] transition-colors focus:bg-[#F3F2EE] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40"
                      >
                        <option value="All">All Locations</option>
                        <option value="DHA Lahore">DHA Lahore</option>
                        <option value="Al-Rehman Garden">Al-Rehman Garden</option>
                        <option value="Bahria Town Lahore">Bahria Town Lahore</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6A]" />
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="relative md:col-span-3">
                    <label
                      htmlFor="hero-price-range"
                      className="mb-1 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E6A]"
                    >
                      <Tag className="h-3 w-3 text-[#C5A059]" />
                      Price Range
                    </label>
                    <div className="relative">
                      <select
                        id="hero-price-range"
                        value={filters.priceRange}
                        onChange={(e) => onFilterChange('priceRange', e.target.value)}
                        style={{ WebkitAppearance: 'none', MozAppearance: 'none' }}
                        className="w-full appearance-none rounded-xl bg-[#F8F7F4] py-2.5 pl-3 pr-8 text-sm font-medium text-[#141414] transition-colors focus:bg-[#F3F2EE] focus:outline-none focus:ring-2 focus:ring-[#C5A059]/40"
                      >
                        <option value="All">Any Budget (PKR)</option>
                        <option value="under-2cr">Under PKR 2 Crore</option>
                        <option value="2cr-4cr">PKR 2 – 4 Crore</option>
                        <option value="above-4cr">Above PKR 4 Crore</option>
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E6A]" />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="md:col-span-3 md:self-end">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#141414] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#262626] focus:outline-none focus:ring-2 focus:ring-[#C5A059]"
                    >
                      <Search className="h-4 w-4 text-[#C5A059]" />
                      <span>Search Properties</span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Quick Filter Prompt Pills beneath Search Bar (matching reference) */}
              <div className="mt-3 hidden flex-wrap items-center justify-center gap-2 sm:flex">
                {QUICK_FILTERS.map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => onQuickFilter(chip.filters)}
                    className="rounded-full border border-white/25 bg-[#141414]/60 px-4 py-1.5 text-xs font-medium text-white/95 backdrop-blur-md transition-all hover:border-[#C5A059] hover:bg-[#141414]/85"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
