import React from 'react';
import { Info, RotateCcw } from 'lucide-react';
import PropertyCard from './PropertyCard';

const CATEGORY_TABS = ['All', 'Residential Plot', 'House for Sale', 'Commercial Plot'];

export default function FeaturedProperties({
  properties,
  filters,
  hasActiveFilters,
  onFilterChange,
  onResetFilters,
  onSelectProperty,
}) {
  return (
    <section id="properties" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F0EFEA] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-3.5 py-1 text-xs font-semibold text-[#9E7B36]">
              <Info className="h-3.5 w-3.5" />
              <span>Sample Showcase Listings • Illustrative PKR Prices</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-2.5 text-base text-[#5C5C58]">
              Explore curated plots, luxury residences, and commercial opportunities across DHA
              Lahore, Al-Rehman Garden, and Bahria Town Lahore.
            </p>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((cat) => {
              const active = filters.category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onFilterChange('category', cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-[#141414] text-white'
                      : 'border border-[#E5E5E0] bg-[#F8F7F4] text-[#4A4A46] hover:border-[#141414] hover:text-[#141414]'
                  }`}
                >
                  {cat === 'All' ? 'All Listings' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search Filter Status Bar */}
        {hasActiveFilters && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm">
            <p className="text-[#4A4A46]">
              Showing <span className="font-semibold text-[#141414]">{properties.length}</span>{' '}
              matching sample {properties.length === 1 ? 'property' : 'properties'}
              {filters.location !== 'All' && (
                <>
                  {' '}
                  in <span className="font-semibold text-[#141414]">{filters.location}</span>
                </>
              )}
              {filters.category !== 'All' && (
                <>
                  {' '}
                  • <span className="font-semibold text-[#141414]">{filters.category}</span>
                </>
              )}
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-[#141414] shadow-sm transition-colors hover:bg-[#141414] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        )}

        {/* Properties Grid */}
        {properties.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#D8D6CF] bg-[#F8F7F4] px-6 py-14 text-center">
            <h3 className="font-display text-lg font-semibold text-[#141414]">
              No sample properties match your selected filters
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5C58]">
              Try clearing your filters or contact our advisors directly on WhatsApp for custom
              off-market listings in your preferred budget.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2A2A2A]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Show All Sample Listings</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
