import React, { useEffect } from 'react';
import {
  Building2,
  CheckCircle2,
  Info,
  MapPin,
  Maximize2,
  MessageCircle,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/company';

export default function PropertyModal({ property, onClose }) {
  useEffect(() => {
    if (!property) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [property, onClose]);

  if (!property) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum Khan Real Estate, I would like full consultation details for "${property.title}" (${property.priceFormatted}).`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-property-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-floating"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close property details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#141414] shadow-md transition-colors hover:bg-[#141414] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image Header */}
        <div className="relative aspect-[16/9] w-full bg-[#F3F2EE]">
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#141414]/85 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
              {property.category}
            </span>
            <span className="rounded-full bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#9E7B36]">
              Sample Demo Listing
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <p className="font-display text-2xl font-bold text-[#141414] sm:text-3xl">
                {property.priceFormatted}
              </p>
              <span className="text-xs font-medium text-[#6E6E6A]">
                Illustrative sample price — contact for current market rates
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E0] bg-[#F8F7F4] px-3.5 py-1.5 text-xs font-semibold text-[#141414]">
              <Maximize2 className="h-3.5 w-3.5 text-[#C5A059]" />
              {property.size} ({property.sizeSqFt})
            </span>
          </div>

          <h3
            id="modal-property-title"
            className="font-display mt-4 text-xl font-bold text-[#141414] sm:text-2xl"
          >
            {property.title}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-sm text-[#5C5C58]">
            <MapPin className="h-4 w-4 text-[#C5A059]" />
            <span>
              {property.location} · {property.sector}, {property.city}
            </span>
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#4A4A46] sm:text-base">
            {property.description}
          </p>

          {/* Key Highlights */}
          <div className="mt-6 rounded-2xl border border-[#E5E5E0] bg-[#F8F7F4] p-4 sm:p-5">
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#141414]">
              <Building2 className="h-4 w-4 text-[#C5A059]" />
              Key Property Highlights
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {property.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-center gap-2 text-sm text-[#4A4A46]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A059]" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Demo Disclaimer */}
          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#C5A059]/30 bg-[#C5A059]/10 p-3.5 text-xs text-[#4A4A46]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7B36]" />
            <p>
              This listing is a representative sample showcase for Khan Real Estate. Reach out via
              WhatsApp or our contact form for live verified inventory and current PKR valuations.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2A2A2A]"
            >
              <MessageCircle className="h-4 w-4 text-[#C5A059]" />
              <span>Inquire on WhatsApp</span>
            </a>
            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-full border border-[#D8D6CF] bg-white px-6 py-3.5 text-sm font-semibold text-[#141414] transition-colors hover:border-[#141414]"
            >
              Request Callback
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
