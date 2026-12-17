import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { LOCATIONS } from '../data/locations';

export default function ExploreLocations({ activeLocation, onSelectLocation }) {
  return (
    <section id="locations" className="bg-[#F8F7F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching reference "Explore Our Homes" */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7B36]">
            Prime Pakistani Communities
          </span>
          <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
            Explore Prime Locations
          </h2>
          <p className="mt-3 text-base text-[#5C5C58]">
            Discover high-potential residential and commercial hubs, with specialized advisory in
            DHA Lahore, Al-Rehman Garden, and Bahria Town Lahore.
          </p>
        </div>

        {/* Location Quick Filter Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {['All', 'DHA Lahore', 'Al-Rehman Garden', 'Bahria Town Lahore'].map((loc) => {
            const isActive = activeLocation === loc;
            return (
              <button
                key={loc}
                type="button"
                onClick={() => onSelectLocation(loc)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-[#141414] text-white shadow-sm'
                    : 'border border-[#E5E5E0] bg-white text-[#4A4A46] hover:border-[#141414] hover:text-[#141414]'
                }`}
              >
                {loc === 'All' ? 'All Locations' : loc}
              </button>
            );
          })}
        </div>

        {/* Tall Vertical Visual Cards (Reference-inspired layout) */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((location) => (
            <article
              key={location.id}
              className="group relative flex h-[400px] flex-col justify-end overflow-hidden rounded-3xl bg-[#141414] shadow-soft"
            >
              <img
                src={location.image}
                alt={`${location.name} residential and commercial real estate`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/92 via-[#141414]/40 to-transparent" />

              <div className="relative z-10 p-6 text-white">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-medium text-[#E8D8B5] backdrop-blur-sm">
                  <MapPin className="h-3 w-3 text-[#C5A059]" />
                  <span>{location.badge}</span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  {location.name}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-white/80">
                  {location.description}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectLocation(location.filterValue)}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#141414] transition-all hover:bg-[#C5A059] hover:text-white"
                >
                  <span>Explore Properties</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
