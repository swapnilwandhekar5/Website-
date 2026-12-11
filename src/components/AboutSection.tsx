import React, { useState } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";

interface AboutSectionProps {
  onEnquire: (context?: string) => void;
}

const PILLARS = [
  {
    index: "01.",
    title: "Orchard-Direct Sourcing",
    detail:
      "We procure seasonal harvests directly from growers across Walki, Ahilyanagar, and Maharashtra's prominent fruit belts.",
  },
  {
    index: "02.",
    title: "Careful Visual Grading",
    detail:
      "Every lot is sorted by size, maturity, and surface cleanliness before packing into ventilated crates or tray cartons.",
  },
  {
    index: "03.",
    title: "Retail & Wholesale Flexibility",
    detail:
      "Whether you require family cartons or multi-crate wholesale consignments, enquiries receive direct one-to-one attention.",
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onEnquire }) => {
  const [primaryImgError, setPrimaryImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white border-y border-[#041F15]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Visual Composition */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[360px] lg:min-h-[480px] rounded-3xl overflow-hidden border border-[#041F15]/10 bg-[#073323] shadow-lg">
              {!primaryImgError ? (
                <img
                  src="/src/assets/images/gallery_mango_pomegranate_1796961739902.jpg"
                  alt="Fresh Alphonso mangoes and ruby Bhagwa pomegranates on emerald slate"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={() => setPrimaryImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-[#FDE047] font-display text-2xl">
                  NATHSEVA TRADERS · Walki, Ahilyanagar
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#041F15]/85 via-[#041F15]/15 to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 text-[#FAF9F5]">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#FDE047]">
                  Walki · Ahilyanagar · Maharashtra
                </p>
                <p className="font-display text-xl sm:text-2xl font-semibold mt-1">
                  Rooted in Maharashtra&apos;s Fruit-Growing Heartland
                </p>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A6B06]">
              About Us
            </p>
            <h2
              className="font-display font-bold text-[#041F15] mt-2 tracking-tight"
              style={{
                fontSize: "clamp(1.85rem, 3.1vw, 2.75rem)",
                textWrap: "balance",
              }}
            >
              About {BUSINESS_CONFIG.name}
            </h2>

            <p className="text-base text-[#354E43] leading-relaxed mt-4">
              Headquartered at Walki in Ahilyanagar, Maharashtra,{" "}
              <strong className="font-semibold text-[#041F15]">
                {BUSINESS_CONFIG.name}
              </strong>{" "}
              focuses on supplying healthy, fresh farm fruits with straightforward
              communication and attentive handling. From renowned local Bhagwa
              pomegranates and sweet lime to seasonal mangoes, grapes, apples,
              and tropical varieties, every batch is chosen for natural taste and
              freshness.
            </p>

            {/* Clean Editorial Numbered Pillars */}
            <div className="mt-8 divide-y divide-[#041F15]/10 border-t border-b border-[#041F15]/10">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-5 flex gap-4 items-start">
                  <span className="font-display text-lg font-bold text-[#9A6B06] tabular-nums shrink-0 pt-0.5">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#041F15]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#354E43] leading-relaxed mt-1">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onEnquire(
                    "Hello NATHSEVA TRADERS, I would like to learn more about your seasonal fruit availability."
                  )
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#041F15] hover:bg-[#073323] text-[#FDE047] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Connect on WhatsApp</span>
              </button>

              <a
                href="#wholesale"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-sm font-semibold text-[#041F15] hover:text-[#9A6B06] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Wholesale Enquiries</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
