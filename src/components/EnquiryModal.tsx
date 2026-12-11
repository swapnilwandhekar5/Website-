import React, { useState, useEffect } from "react";
import { X, MessageCircle, Copy, Check, ExternalLink, Settings2 } from "lucide-react";
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  getConfiguredWhatsAppNumber,
} from "../config/business";

interface EnquiryModalProps {
  isOpen: boolean;
  initialMessage: string;
  selectedFruits: string[];
  onClose: () => void;
  onClearBasket?: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  initialMessage,
  selectedFruits,
  onClose,
  onClearBasket,
}) => {
  const [messageText, setMessageText] = useState(initialMessage);
  const [customWaNumber, setCustomWaNumber] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMessageText(initialMessage);
      setCopied(false);
    }
  }, [isOpen, initialMessage]);

  if (!isOpen) return null;

  const configuredDigits = getConfiguredWhatsAppNumber();
  const activeWaUrl = buildWhatsAppUrl(messageText, customWaNumber);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 bg-[#041F15]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-[#FAF9F5] border border-[#041F15]/15 shadow-2xl overflow-hidden text-[#041F15]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#041F15] text-[#FAF9F5] flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FDE047]">
              {BUSINESS_CONFIG.name}
            </p>
            <h3
              id="enquiry-modal-title"
              className="font-display text-xl font-bold mt-0.5"
            >
              WhatsApp Fruit Enquiry
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close enquiry window"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FAF9F5] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {selectedFruits.length > 0 && (
            <div className="flex items-center justify-between gap-3 text-xs text-[#354E43] pb-3 border-b border-[#041F15]/10">
              <span>
                Selected from catalogue:{" "}
                <strong className="text-[#041F15]">
                  {selectedFruits.length}{" "}
                  {selectedFruits.length === 1 ? "variety" : "varieties"}
                </strong>
              </span>
              {onClearBasket && (
                <button
                  type="button"
                  onClick={onClearBasket}
                  className="font-semibold text-[#9A6B06] hover:text-[#041F15] cursor-pointer"
                >
                  Clear list
                </button>
              )}
            </div>
          )}

          <div>
            <label
              htmlFor="wa-message-editor"
              className="block text-xs font-semibold text-[#041F15] mb-1.5"
            >
              Enquiry Message (Editable)
            </label>
            <textarea
              id="wa-message-editor"
              rows={5}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#041F15]/15 text-sm text-[#041F15] leading-relaxed focus:outline-none focus:border-[#041F15]"
            />
          </div>

          {/* Configurable WhatsApp Number Notice when WHATSAPP_NUMBER is empty */}
          {!configuredDigits && (
            <div className="rounded-xl bg-[#FEF7E6] border border-[#EAB308]/40 p-4 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <Settings2
                  className="w-4 h-4 text-[#9A6B06] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-xs text-[#354E43] leading-relaxed">
                  <p className="font-semibold text-[#041F15]">
                    WhatsApp Number Ready to Configure
                  </p>
                  <p className="mt-0.5">
                    Set <code className="font-mono bg-white px-1 py-0.5 rounded">WHATSAPP_NUMBER</code>{" "}
                    inside <code className="font-mono bg-white px-1 py-0.5 rounded">src/config/business.ts</code>{" "}
                    for instant one-click launch, or enter a destination WhatsApp
                    number below to test now:
                  </p>
                </div>
              </div>
              <input
                type="tel"
                inputMode="numeric"
                value={customWaNumber}
                onChange={(e) => setCustomWaNumber(e.target.value)}
                placeholder="Enter WhatsApp number with country code (e.g. 9198XXXXXXXX)"
                aria-label="Enter WhatsApp number with country code"
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#041F15]/15 text-xs text-[#041F15] placeholder:text-[#667D73] focus:outline-none focus:border-[#041F15]"
              />
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            {activeWaUrl ? (
              <a
                href={activeWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#041F15] hover:bg-[#073323] text-[#FDE047] text-sm font-semibold transition-colors shadow-md whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Open in WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#041F15]/20 text-[#041F15]/50 text-sm font-semibold cursor-not-allowed whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enter Number Above to Launch</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-[#041F15]/15 hover:border-[#041F15]/40 text-[#041F15] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Message</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
