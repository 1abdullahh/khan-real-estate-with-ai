import React from 'react';
import { Building2, Eye, MapPin, Maximize2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

export default function PropertyCard({ property, onViewDetails }) {
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Khan Real Estate, I am interested in the sample listing: "${property.title}" (${property.priceFormatted}). Please share available options and consultation details.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E5E0] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D4D0C5] hover:shadow-soft">
      {/* Property Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F2EE]">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#141414]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {property.category}
          </span>
          {property.isDemoPrice && (
            <span className="rounded-full bg-[#F8F7F4]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#9E7B36] backdrop-blur-sm">
              Sample Listing
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Price Row matching reference card layout */}
        <div className="flex items-baseline justify-between gap-2">
          <p className="font-display text-xl font-bold tracking-tight text-[#141414] sm:text-2xl">
            {property.priceFormatted}
          </p>
          <span className="rounded-md bg-[#F8F7F4] px-2 py-0.5 text-[11px] font-medium text-[#6E6E6A]">
            Demo Price
          </span>
        </div>

        <h3 className="font-display mt-2 text-base font-semibold leading-snug text-[#141414] sm:text-lg">
          {property.title}
        </h3>

        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#5C5C58]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
          <span>
            {property.location} · {property.sector}
          </span>
        </p>

        {/* Specs Divider & Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F0EFEA] pt-4 text-xs font-medium text-[#4A4A46]">
          <span className="inline-flex items-center gap-1.5">
            <Maximize2 className="h-3.5 w-3.5 text-[#9E7B36]" />
            {property.size}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-[#9E7B36]" />
            {property.category}
          </span>
          {property.bedrooms && (
            <span className="text-[#6E6E6A]">{property.bedrooms} Beds</span>
          )}
        </div>

        {/* Card Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => onViewDetails(property)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-2.5 text-xs font-semibold text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-white"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Details</span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#C5A059]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#C5A059] group-hover:text-white" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
