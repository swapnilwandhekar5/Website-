import React from "react";
import { MessageCircle, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenEnquiry }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#041F15] text-[#FAF9F5] border-t border-[#EAB308]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FDE047]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#C7DDD2] leading-relaxed max-w-sm">
              Farm-sourced fresh fruits supplied for retail and wholesale
              enquiries across seasonal varieties.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FDE047]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#D3E4DC]">
              <li>
                <a href="#hero" className="hover:text-[#FDE047] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#catalogue" className="hover:text-[#FDE047] transition-colors">
                  Our Fresh Fruits (18)
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FDE047] transition-colors">
                  About NATHSEVA TRADERS
                </a>
              </li>
              <li>
                <a href="#wholesale" className="hover:text-[#FDE047] transition-colors">
                  Wholesale Enquiry
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FDE047] transition-colors">
                  Fruit Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#FDE047] transition-colors">
                  Contact &amp; Map
                </a>
              </li>
            </ul>
          </div>

          {/* Address & Direct Action */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FDE047]">
              Location &amp; Enquiries
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#D3E4DC]">
              <MapPin className="w-4 h-4 text-[#FDE047] shrink-0 mt-1" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {BUSINESS_CONFIG.address.line1}
                <br />
                {BUSINESS_CONFIG.address.line2}
              </address>
            </div>
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9BB7AA]">
          <p>
            © {year} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p>
            {BUSINESS_CONFIG.tagline} · Walki, Ahilyanagar
          </p>
        </div>
      </div>
    </footer>
  );
};
