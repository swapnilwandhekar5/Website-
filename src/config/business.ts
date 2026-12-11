/**
 * NATHSEVA TRADERS — Business & WhatsApp Configuration
 * ----------------------------------------------------
 * Update WHATSAPP_NUMBER below with your active WhatsApp Business number
 * in international format without '+' or spaces (e.g., "9198XXXXXXXX").
 * Leave empty ("") until your real business number is ready; the site will
 * cleanly prompt visitors with a copyable enquiry and configurable number box
 * rather than routing to an unverified number.
 */

export const BUSINESS_CONFIG = {
  name: "NATHSEVA TRADERS",
  tagline: "HEALTHY & FRESH FRUITS",
  address: {
    line1: "AT.POST-WALKI, TAL.DIST-AHILYANAGAR",
    line2: "AHILYANAGAR, Maharashtra, 414006",
    full: "AT.POST-WALKI, TAL.DIST-AHILYANAGAR, AHILYANAGAR, Maharashtra, 414006",
    city: "Ahilyanagar",
    state: "Maharashtra",
    postalCode: "414006",
    country: "India",
  },
  // CONFIGURE YOUR WHATSAPP NUMBER HERE (digits only with country code, e.g. "919876543210")
  WHATSAPP_NUMBER: "",
  // Optional: update with your official email address if desired
  CONTACT_EMAIL: "",
  mapQuery: "Walki, Ahilyanagar, Maharashtra 414006, India",
} as const;

/**
 * Sanitizes a phone number string to digits only for wa.me links.
 */
export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, "");
}

/**
 * Returns the active configured WhatsApp digits, or null if not yet configured.
 */
export function getConfiguredWhatsAppNumber(overrideNumber?: string): string | null {
  const candidate = sanitizePhoneDigits(overrideNumber || BUSINESS_CONFIG.WHATSAPP_NUMBER);
  if (candidate.length >= 10) {
    return candidate;
  }
  return null;
}

/**
 * Builds a pre-filled WhatsApp wa.me URL when a valid number is provided.
 */
export function buildWhatsAppUrl(message: string, overrideNumber?: string): string | null {
  const digits = getConfiguredWhatsAppNumber(overrideNumber);
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
