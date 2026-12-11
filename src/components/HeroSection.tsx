import React, { useState, useRef } from "react";
import { ArrowDownRight, MessageCircle, MapPin } from "lucide-react";
import { BUSINESS_CONFIG } from "../config/business";
import type { FruitArtKey } from "../data/fruits";
import { FruitArtwork3D } from "./FruitArtwork3D";

interface HeroSectionProps {
  onShopNow: () => void;
  onEnquireFruit: (fruitName?: string) => void;
}

interface FloatingFruitNode {
  name: string;
  artKey: FruitArtKey;
  positionClass: string;
  animClass: string;
  depthOffset: number;
}

const FLOATING_HERO_FRUITS: FloatingFruitNode[] = [
  {
    name: "Kashmiri Red Apple",
    artKey: "red-apple",
    positionClass: "-top-5 -left-4 sm:-left-7",
    animClass: "animate-float-slow",
    depthOffset: 36,
  },
  {
    name: "Alphonso Mango",
    artKey: "alphonso-mango",
    positionClass: "-top-6 right-4 sm:right-8",
    animClass: "animate-float-medium",
    depthOffset: 44,
  },
  {
    name: "Cavendish Banana",
    artKey: "cavendish-banana",
    positionClass: "top-1/3 -right-5 sm:-right-8",
    animClass: "animate-float-reverse",
    depthOffset: 28,
  },
  {
    name: "Nashik Green Grapes",
    artKey: "green-grapes",
    positionClass: "bottom-8 -left-5 sm:-left-8",
    animClass: "animate-float-medium",
    depthOffset: 40,
  },
  {
    name: "Nagpur Orange",
    artKey: "nagpur-orange",
    positionClass: "-bottom-6 left-1/3",
    animClass: "animate-float-slow",
    depthOffset: 34,
  },
  {
    name: "Bhagwa Pomegranate",
    artKey: "bhagwa-pomegranate",
    positionClass: "-bottom-4 -right-3 sm:-right-6",
    animClass: "animate-float-reverse",
    depthOffset: 48,
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onEnquireFruit,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 10).toFixed(2)),
      ry: Number((x * 12).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="hero"
      className="relative min-h-[820px] lg:min-h-[860px] pt-24 pb-20 lg:pt-28 lg:pb-24 flex items-center overflow-hidden bg-[#041F15]"
    >
      {/* Full-bleed Farm Orchard Landscape Backdrop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_farm_landscape_1796961738151.jpg"
          alt="Sunlit fruit orchards in rural Maharashtra foothills at golden hour"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.03]"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        {/* Measured deep emerald contrast scrim for crisp WCAG AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#041F15]/95 via-[#041F15]/82 to-[#041F15]/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041F15] via-transparent to-[#041F15]/60"
        />
      </div>

      {/* Subtle warm golden ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 right-1/4 w-[480px] h-[480px] rounded-full bg-[#EAB308]/12 blur-[120px] z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] text-[#FDE047] uppercase">
              {BUSINESS_CONFIG.tagline}
            </p>

            <h1
              className="font-display font-bold text-[#FAF9F5] leading-[1.06] tracking-tight max-w-xl"
              style={{
                fontSize: "clamp(2.5rem, 4.4vw, 4.1rem)",
                textWrap: "balance",
              }}
            >
              Fresh Fruits Direct from Farm
            </h1>

            <p className="text-base sm:text-lg text-[#E2ECE7] leading-relaxed max-w-lg">
              {BUSINESS_CONFIG.name} brings carefully sorted, farm-sourced mangoes,
              pomegranates, grapes, apples, citrus, and tropical harvests from
              Walki, Ahilyanagar for direct retail and wholesale enquiries.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onShopNow}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] font-semibold text-base shadow-xl shadow-black/30 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE047]"
              >
                <span>Shop Now</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onEnquireFruit()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#073323]/90 hover:bg-[#0B3D2A] text-[#FAF9F5] border border-[#EAB308]/45 font-semibold text-base transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
              >
                <MessageCircle className="w-4 h-4 text-[#FDE047]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </button>
            </div>

            {/* Grounded Location Metadata (Zero-pill unboxed typography) */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#C7DDD2]">
              <span className="inline-flex items-center gap-1.5 text-[#FDE047] font-medium">
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                Walki, Ahilyanagar
              </span>
              <span aria-hidden="true">·</span>
              <span>Maharashtra 414006</span>
              <span aria-hidden="true">·</span>
              <span>18 Seasonal Varieties</span>
            </div>
          </div>

          {/* Right 3D Interactive Floating Fruits Stage */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              className="perspective-container relative w-full max-w-[520px] aspect-[4/3]"
            >
              <div
                className="preserve-3d relative w-full h-full rounded-3xl transition-transform duration-200 ease-out"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >
                {/* Golden halo ring */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#EAB308]/25 via-transparent to-[#10B981]/25 blur-xl"
                />

                {/* Central Ultra-Realistic 3D Fruit Cluster Studio Image */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[#EAB308]/35 bg-[#041F15] shadow-[0_32px_70px_rgba(0,0,0,0.6)]">
                  {!imgError ? (
                    <img
                      src="/src/assets/images/hero_3d_fruit_cluster_1796961738239.jpg"
                      alt="Floating apples, mangoes, bananas, grapes, oranges, and pomegranates in studio lighting"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#073323] to-[#041F15] flex items-center justify-center p-8 text-center">
                      <span className="font-display text-2xl text-[#FDE047]">
                        NATHSEVA TRADERS · Fresh Orchard Harvest
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#041F15]/60 via-transparent to-transparent pointer-events-none"
                  />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#FAF9F5]/90">
                    <span className="font-medium tracking-wide">
                      Farm-Sorted Seasonal Harvest
                    </span>
                    <span className="text-[#FDE047] font-semibold">
                      Click any floating fruit to enquire
                    </span>
                  </div>
                </div>

                {/* 6 Floating 3D Fruit Nodes (Apple, Mango, Banana, Grapes, Orange, Pomegranate) */}
                {FLOATING_HERO_FRUITS.map((fruit) => (
                  <button
                    key={fruit.name}
                    type="button"
                    onClick={() => onEnquireFruit(fruit.name)}
                    title={`Enquire about ${fruit.name}`}
                    aria-label={`Enquire about ${fruit.name}`}
                    style={{
                      transform: `translateZ(${fruit.depthOffset}px)`,
                    }}
                    className={`group absolute ${fruit.positionClass} w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#073323]/92 backdrop-blur-md border border-[#EAB308]/40 shadow-[0_18px_36px_rgba(0,0,0,0.55)] p-1.5 flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 hover:border-[#FDE047] focus-visible:outline-2 focus-visible:outline-[#FDE047]`}
                  >
                    <div className={`w-full h-full ${fruit.animClass}`}>
                      <FruitArtwork3D artKey={fruit.artKey} className="w-full h-full drop-shadow-md" />
                    </div>
                    <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-150 absolute -bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded bg-[#041F15] text-[#FDE047] text-[11px] font-medium whitespace-nowrap border border-[#EAB308]/30 shadow-md">
                      {fruit.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
