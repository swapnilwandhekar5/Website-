import React, { useState, useMemo, useRef } from "react";
import { Search, MessageCircle, Plus, Check, X } from "lucide-react";
import {
  FRUIT_CATALOGUE,
  FRUIT_CATEGORIES,
  type FruitCategory,
  type FruitVariety,
} from "../data/fruits";
import { FruitArtwork3D } from "./FruitArtwork3D";

interface FruitCatalogueProps {
  selectedFruits: string[];
  onToggleBasket: (fruitName: string) => void;
  onEnquireSingle: (fruitName: string) => void;
  onOpenBasketEnquiry: () => void;
}

interface TiltFruitCardProps {
  fruit: FruitVariety;
  isSelected: boolean;
  onToggleBasket: (fruitName: string) => void;
  onEnquireSingle: (fruitName: string) => void;
}

const TiltFruitCard: React.FC<TiltFruitCardProps> = ({
  fruit,
  isSelected,
  onToggleBasket,
  onEnquireSingle,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: Number(((0.5 - ny) * 9).toFixed(2)),
      ry: Number(((nx - 0.5) * 11).toFixed(2)),
      gx: Math.round(nx * 100),
      gy: Math.round(ny * 100),
    });
  };

  const handleLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="perspective-container group"
    >
      <div
        className="preserve-3d h-full flex flex-col rounded-2xl bg-white border border-[#041F15]/10 overflow-hidden transition-all duration-200 ease-out hover:border-[#D49A1A]/60 hover:shadow-[0_22px_45px_-14px_rgba(4,31,21,0.18)]"
        style={{
          transform: hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
        }}
      >
        {/* 3D Studio Stage (65% visual emphasis) */}
        <div
          className="relative h-56 sm:h-60 flex items-center justify-center p-6 overflow-hidden transition-colors duration-200"
          style={{ backgroundColor: fruit.surfaceTint }}
        >
          {/* Dynamic interactive specular spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: hovered ? 0.85 : 0.35,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 62%)`,
            }}
          />

          {/* Subtle golden pedestal ring */}
          <div
            aria-hidden="true"
            className="absolute bottom-5 w-32 h-5 rounded-full blur-md opacity-25 transition-transform duration-200 group-hover:scale-110"
            style={{ backgroundColor: fruit.highlightHex }}
          />

          <div
            className="relative z-10 w-40 h-40 transition-transform duration-200 ease-out group-hover:scale-110"
            style={{
              transform: hovered ? "translateZ(26px)" : "translateZ(0px)",
            }}
          >
            <FruitArtwork3D artKey={fruit.artKey} className="w-full h-full drop-shadow-lg" />
          </div>

          {/* Add to Enquiry List quick toggle */}
          <button
            type="button"
            onClick={() => onToggleBasket(fruit.name)}
            aria-pressed={isSelected}
            aria-label={
              isSelected
                ? `Remove ${fruit.name} from enquiry list`
                : `Add ${fruit.name} to enquiry list`
            }
            className={`absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer border ${
              isSelected
                ? "bg-[#041F15] text-[#FDE047] border-[#041F15] shadow-sm"
                : "bg-white/90 text-[#082218] border-[#041F15]/12 hover:border-[#041F15]/35"
            }`}
          >
            {isSelected ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Select</span>
              </>
            )}
          </button>
        </div>

        {/* Clean Unboxed Card Body */}
        <div className="flex-1 flex flex-col p-5 sm:p-6">
          {/* Zero-pill metadata */}
          <div className="flex items-center gap-2 text-xs text-[#4A6358] font-medium">
            <span>{fruit.category}</span>
            <span aria-hidden="true">·</span>
            <span>{fruit.seasonality}</span>
          </div>

          <h3 className="font-display text-xl font-bold text-[#041F15] mt-1.5 tracking-tight">
            {fruit.name}
          </h3>

          <p className="text-xs font-medium text-[#9A6B06] mt-0.5">
            {fruit.regionalTag}
          </p>

          <p className="text-sm text-[#354E43] leading-relaxed mt-3 flex-1">
            {fruit.description}
          </p>

          <div className="mt-4 pt-4 border-t border-[#041F15]/10 flex items-center justify-between gap-3">
            <span className="text-xs font-medium text-[#4A6358] truncate">
              {fruit.tradeFormat}
            </span>

            <button
              type="button"
              onClick={() => onEnquireSingle(fruit.name)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#041F15] hover:bg-[#073323] text-[#FDE047] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Enquire</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export const FruitCatalogue: React.FC<FruitCatalogueProps> = ({
  selectedFruits,
  onToggleBasket,
  onEnquireSingle,
  onOpenBasketEnquiry,
}) => {
  const [activeCategory, setActiveCategory] = useState<"All" | FruitCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFruits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FRUIT_CATALOGUE.filter((item) => {
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.regionalTag.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="catalogue"
      className="py-20 lg:py-28 bg-[#FAF9F5] text-[#082218]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#041F15]/12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A6B06]">
              Seasonal Orchard Catalogue
            </p>
            <h2
              className="font-display font-bold text-[#041F15] mt-2 tracking-tight"
              style={{
                fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)",
                textWrap: "balance",
              }}
            >
              Our Fresh Fruits
            </h2>
            <p className="text-base text-[#354E43] mt-3 leading-relaxed">
              Explore 18 farm-sourced fruit varieties available for retail and
              wholesale enquiries. Select varieties or enquire directly on WhatsApp
              for current seasonal availability and rates.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80">
            <label htmlFor="fruit-search" className="sr-only">
              Search fruit varieties
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#4A6358] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="fruit-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mangoes, grapes, apples..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#041F15]/15 text-sm text-[#041F15] placeholder:text-[#667D73] focus:outline-none focus:border-[#041F15] focus:ring-2 focus:ring-[#EAB308]/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A6358] hover:text-[#041F15] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Category Segmented Filter Bar */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter fruits by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#EFECE3] border border-[#041F15]/8"
          >
            {FRUIT_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#041F15] text-[#FDE047] shadow-sm"
                      : "text-[#354E43] hover:text-[#041F15] hover:bg-white/60"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {selectedFruits.length > 0 && (
            <button
              type="button"
              onClick={onOpenBasketEnquiry}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Enquire Selected ({selectedFruits.length})
              </span>
            </button>
          )}
        </div>

        {/* Result Count Line */}
        <div className="mt-5 flex items-center justify-between text-xs text-[#4A6358] tabular-nums">
          <span>
            Showing {filteredFruits.length} of {FRUIT_CATALOGUE.length} fruit varieties
          </span>
          {selectedFruits.length > 0 && (
            <span className="font-medium text-[#041F15]">
              {selectedFruits.length} selected for combined enquiry
            </span>
          )}
        </div>

        {/* 18-Variety Grid */}
        {filteredFruits.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white border border-[#041F15]/10 p-12 text-center">
            <p className="font-display text-xl font-semibold text-[#041F15]">
              No matching fruit varieties found
            </p>
            <p className="text-sm text-[#4A6358] mt-2">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 px-5 py-2.5 rounded-lg bg-[#041F15] text-[#FDE047] text-sm font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredFruits.map((fruit) => (
              <TiltFruitCard
                key={fruit.id}
                fruit={fruit}
                isSelected={selectedFruits.includes(fruit.name)}
                onToggleBasket={onToggleBasket}
                onEnquireSingle={onEnquireSingle}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
