export const COMPANY_CONFIG = {
  name: 'Khan Real Estate',
  tagline: 'Premium Residential & Commercial Real Estate in Pakistan',
  description:
    'Khan Real Estate connects buyers and investors with verified residential plots, designer homes, commercial opportunities, and files across Lahore and Pakistan.',
  phoneDisplay: '0331 5315733 | 0312 5111212',
  whatsappDisplay: '0331 5315733 | 0312 5111212',
  emailDisplay: 'khanrealestate@gmail.com',
  addressDisplay: '[ADD OFFICE ADDRESS]',
  // WhatsApp number used by all CTA links.
  whatsappPlaceholderNumber: '923315315733',
  copyrightYear: 2026,
  // n8n chat trigger (Embedded mode). The workflow must be active.
  chatWebhookUrl: 'https://helo42w234.app.n8n.cloud/webhook/d369e665-bd7d-478d-92a1-ed08fd898443/chat',
};

/**
 * Generates a functional WhatsApp inquiry URL using the configured number.
 */
export function buildWhatsAppUrl(message) {
  const defaultMsg =
    message ||
    'Assalam-o-Alaikum, I would like to inquire about properties with Khan Real Estate.';
  return `https://wa.me/${COMPANY_CONFIG.whatsappPlaceholderNumber}?text=${encodeURIComponent(defaultMsg)}`;
}
