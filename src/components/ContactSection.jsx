import React, { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_CONFIG, buildWhatsAppUrl } from '../config/company';
import { inquiryService } from '../services/inquiryService';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  propertyInterest: 'Residential Plot',
  preferredLocation: 'DHA Lahore',
  message: '',
};

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const whatsappUrl = buildWhatsAppUrl(
    'Assalam-o-Alaikum Khan Real Estate, I would like to schedule a property consultation.'
  );

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = inquiryService.validateInquiry(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const record = inquiryService.submitInquiry(form);
    setSubmittedRecord(record);
    setErrors({});
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="bg-[#F8F7F4] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Company Contact Information */}
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7B36]">
              Get In Touch
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#141414] sm:text-4xl">
              Connect with {COMPANY_CONFIG.name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C5C58]">
              Whether you are buying your family home, evaluating plots in DHA Lahore or Al-Rehman
              Garden, or planning an investment, our team is ready to assist.
            </p>

            <div className="mt-8 space-y-4 rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft">
              <div className="flex items-start gap-4 border-b border-[#F0EFEA] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#9E7B36]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                    Contact Number
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#141414]">
                    {COMPANY_CONFIG.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-[#F0EFEA] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#9E7B36]">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#141414]">
                    {COMPANY_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-b border-[#F0EFEA] pb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#9E7B36]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                    Email
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#141414]">
                    {COMPANY_CONFIG.emailDisplay}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F8F7F4] text-[#9E7B36]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#6E6E6A]">
                    Office Address
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#141414]">
                    {COMPANY_CONFIG.addressDisplay}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2A2A2A]"
            >
              <MessageCircle className="h-4 w-4 text-[#C5A059]" />
              <span>Chat Directly on WhatsApp</span>
            </a>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E5E5E0] bg-white p-6 shadow-soft sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#141414]">
                Send a Property Inquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#5C5C58]">
                Share your requirements and our property consultant will respond promptly.
              </p>

              {submittedRecord && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C5A059]/40 bg-[#C5A059]/10 p-4 text-sm text-[#141414]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7B36]" />
                  <div>
                    <p className="font-semibold">Inquiry received for {submittedRecord.fullName}</p>
                    <p className="mt-0.5 text-xs text-[#4A4A46]">
                      Thank you for contacting {COMPANY_CONFIG.name} regarding{' '}
                      {submittedRecord.propertyInterest} in {submittedRecord.preferredLocation}. For
                      immediate assistance, you may also message us on WhatsApp.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      className={`w-full rounded-xl border bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E8E88] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.fullName
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-[#E5E5E0] focus:border-[#C5A059] focus:ring-[#C5A059]/25'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="e.g. 0300 0000000"
                      className={`w-full rounded-xl border bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E8E88] focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.phone
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-[#E5E5E0] focus:border-[#C5A059] focus:ring-[#C5A059]/25'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Property Interest */}
                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Property Interest *
                    </label>
                    <select
                      id="contact-interest"
                      value={form.propertyInterest}
                      onChange={(e) => handleChange('propertyInterest', e.target.value)}
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/25"
                    >
                      <option value="Residential Plot">Residential Plot</option>
                      <option value="Commercial Plot">Commercial Plot</option>
                      <option value="Houses for Sale">Houses for Sale</option>
                      <option value="Residential Files">Residential Files</option>
                      <option value="Investment Properties">Investment Properties</option>
                      <option value="Buying & Selling Consultation">
                        Buying &amp; Selling Consultation
                      </option>
                    </select>
                  </div>

                  {/* Preferred Location */}
                  <div>
                    <label
                      htmlFor="contact-location"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                    >
                      Preferred Location *
                    </label>
                    <select
                      id="contact-location"
                      value={form.preferredLocation}
                      onChange={(e) => handleChange('preferredLocation', e.target.value)}
                      className="w-full rounded-xl border border-[#E5E5E0] bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] focus:border-[#C5A059] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C5A059]/25"
                    >
                      <option value="DHA Lahore">DHA Lahore</option>
                      <option value="Al-Rehman Garden">Al-Rehman Garden</option>
                      <option value="Bahria Town Lahore">Bahria Town Lahore</option>
                      <option value="Other Popular Areas in Pakistan">
                        Other Popular Areas in Pakistan
                      </option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#4A4A46]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us about the plot size, house requirements, or investment budget you have in mind..."
                    className={`w-full rounded-xl border bg-[#F8F7F4] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8E8E88] focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#E5E5E0] focus:border-[#C5A059] focus:ring-[#C5A059]/25'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2A2A2A] sm:w-auto"
                >
                  <Send className="h-4 w-4 text-[#C5A059]" />
                  <span>Submit Inquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
