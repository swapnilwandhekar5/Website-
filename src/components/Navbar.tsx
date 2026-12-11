import React, { useState, useEffect } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onOpenEnquiry: () => void;
  basketCount: number;
}

const NAV_LINKS = [
  { label: "Fruits", href: "#catalogue" },
  { label: "About", href: "#about" },
  { label: "Wholesale", href: "#wholesale" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiry, basketCount }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? "bg-[#041F15]/95 backdrop-blur-md border-b border-[#EAB308]/20 shadow-lg shadow-black/20"
          : "bg-[#041F15]/60 backdrop-blur-sm border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#hero");
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAB308] rounded-md"
        >
          <BrandLogo variant="light" />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#FAF9F5]/85"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 hover:text-[#FDE047] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#EAB308] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAB308]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEnquiry}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] text-sm font-semibold transition-all duration-150 shadow-md shadow-black/25 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              WhatsApp Enquiry{basketCount > 0 ? ` (${basketCount})` : ""}
            </span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#FAF9F5] hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#041F15] border-t border-[#EAB308]/20 px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="block py-2.5 px-3 rounded-lg text-base font-medium text-[#FAF9F5] hover:bg-[#073323] hover:text-[#FDE047] transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenEnquiry();
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EAB308] text-[#041F15] font-semibold text-sm cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>
              WhatsApp Enquiry{basketCount > 0 ? ` (${basketCount})` : ""}
            </span>
          </button>
        </div>
      )}
    </header>
  );
};
