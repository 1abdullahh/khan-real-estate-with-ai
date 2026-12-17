import React, { useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ExploreLocations from '../components/ExploreLocations';
import FeaturedProperties from '../components/FeaturedProperties';
import WhyChooseUs from '../components/WhyChooseUs';
import AboutSection from '../components/AboutSection';
import CTASection from '../components/CTASection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import PropertyModal from '../components/PropertyModal';
import ChatWidget from '../components/ChatWidget';
import { propertyService } from '../services/propertyService';

const DEFAULT_FILTERS = {
  purpose: 'All',
  category: 'All',
  location: 'All',
  priceRange: 'All',
  query: '',
};

export default function Home() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = useMemo(
    () => propertyService.listPublicProperties(filters),
    [filters]
  );

  const hasActiveFilters =
    filters.purpose !== 'All' ||
    filters.category !== 'All' ||
    filters.location !== 'All' ||
    filters.priceRange !== 'All' ||
    filters.query.trim() !== '';

  const scrollToProperties = () => {
    const el = document.getElementById('properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
      // Clear quick-query text if user explicitly adjusts dropdowns
      query: field === 'query' ? value : '',
    }));
  };

  const handleQuickFilter = (preset) => {
    setFilters({ ...DEFAULT_FILTERS, ...preset });
    scrollToProperties();
  };

  const handleSelectLocation = (locationValue) => {
    setFilters({
      ...DEFAULT_FILTERS,
      location: locationValue,
    });
    scrollToProperties();
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <Navbar />

      <main>
        <Hero
          filters={filters}
          onFilterChange={handleFilterChange}
          onSearchSubmit={scrollToProperties}
          onQuickFilter={handleQuickFilter}
        />

        <ExploreLocations
          activeLocation={filters.location}
          onSelectLocation={handleSelectLocation}
        />

        <FeaturedProperties
          properties={filteredProperties}
          filters={filters}
          hasActiveFilters={hasActiveFilters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          onSelectProperty={setSelectedProperty}
        />

        <WhyChooseUs />

        <AboutSection />

        <CTASection />

        <ContactSection />
      </main>

      <Footer onSelectLocation={handleSelectLocation} />

      <ChatWidget />

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
