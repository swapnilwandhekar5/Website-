import React, { useState } from "react";
import { MapPin, ExternalLink, MessageCircle, Send } from "lucide-react";
import { BUSINESS_CONFIG, getConfiguredWhatsAppNumber } from "../config/business";

interface ContactSectionProps {
  onEnquire: (message: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onEnquire }) => {
  const [name, setName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");

  const configuredPhone = getConfiguredWhatsAppNumber();
  const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    BUSINESS_CONFIG.mapQuery
  )}&output=embed`;
  const mapDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_CONFIG.address.full
  )}`;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError("Please enter your name and enquiry message.");
      return;
    }
    setFormError("");
    const composed = [
      "General Enquiry — NATHSEVA TRADERS",
      `Name: ${name.trim()}`,
      phoneOrEmail.trim() ? `Contact: ${phoneOrEmail.trim()}` : null,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");

    onEnquire(composed);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-white border-t border-[#041F15]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A6B06]">
            Visit or Message Us
          </p>
          <h2
            className="font-display font-bold text-[#041F15] mt-2 tracking-tight"
            style={{
              fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)",
              textWrap: "balance",
            }}
          >
            Contact {BUSINESS_CONFIG.name}
          </h2>
          <p className="text-base text-[#354E43] mt-3 leading-relaxed">
            Reach out for daily fruit availability, retail crates, or wholesale
            procurement discussions from our Walki, Ahilyanagar base.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Address Details + Embedded Map */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-2xl bg-[#FAF9F5] border border-[#041F15]/12 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#9A6B06]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Business Address</span>
                </div>
                <p className="font-display text-lg font-bold text-[#041F15]">
                  {BUSINESS_CONFIG.name}
                </p>
                <address className="not-italic text-sm text-[#354E43] leading-relaxed">
                  {BUSINESS_CONFIG.address.line1}
                  <br />
                  {BUSINESS_CONFIG.address.line2}
                </address>
                <p className="text-xs text-[#4A6358] pt-1">
                  WhatsApp Line:{" "}
                  {configuredPhone ? (
                    <span className="font-semibold text-[#041F15] tabular-nums">
                      +{configuredPhone}
                    </span>
                  ) : (
                    <span className="font-medium text-[#9A6B06]">
                      Configurable in business settings
                    </span>
                  )}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 shrink-0">
                <a
                  href={mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#041F15]/15 hover:border-[#041F15]/40 text-xs font-semibold text-[#041F15] transition-colors whitespace-nowrap"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onEnquire(
                      "Hello NATHSEVA TRADERS, I would like to connect regarding your fresh fruit supply."
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#041F15] hover:bg-[#073323] text-xs font-semibold text-[#FDE047] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </button>
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="flex-1 min-h-[300px] rounded-2xl overflow-hidden border border-[#041F15]/12 bg-[#EFECE3]">
              <iframe
                title="NATHSEVA TRADERS Location Map — Walki, Ahilyanagar, Maharashtra 414006"
                src={mapEmbedUrl}
                className="w-full h-full min-h-[300px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Direct Enquiry Form */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleContactSubmit}
              className="h-full rounded-2xl bg-[#FAF9F5] border border-[#041F15]/12 p-6 sm:p-8 flex flex-col justify-between gap-5"
              noValidate
            >
              <div className="space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#041F15]">
                    Send a Direct Message
                  </h3>
                  <p className="text-sm text-[#4A6358] mt-1">
                    Compose your question below to prepare an instant WhatsApp
                    enquiry.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#041F15] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#041F15]/15 text-sm text-[#041F15] placeholder:text-[#667D73] focus:outline-none focus:border-[#041F15]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-[#041F15] mb-1.5"
                  >
                    Phone Number or Email (Optional)
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="How we can reach back"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#041F15]/15 text-sm text-[#041F15] placeholder:text-[#667D73] focus:outline-none focus:border-[#041F15]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#041F15] mb-1.5"
                  >
                    Enquiry Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us which fruits or quantities you are looking for..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#041F15]/15 text-sm text-[#041F15] placeholder:text-[#667D73] focus:outline-none focus:border-[#041F15]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {formError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] text-sm font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Continue to WhatsApp Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
