import React, { useState } from "react";
import { Expand, X, MessageCircle } from "lucide-react";

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  enquiryPrompt: string;
  spanClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "mango-pomegranate",
    src: "/src/assets/images/gallery_mango_pomegranate_1796961739902.jpg",
    alt: "Ripe golden Alphonso mangoes and ruby red Bhagwa pomegranates on dark emerald slate",
    title: "Mangoes & Bhagwa Pomegranates",
    subtitle: "Signature Deccan orchard harvest",
    enquiryPrompt:
      "Hello NATHSEVA TRADERS, I would like to enquire about Alphonso Mangoes and Bhagwa Pomegranates.",
    spanClass: "md:col-span-7 aspect-[16/10]",
  },
  {
    id: "grapes-apples-citrus",
    src: "/src/assets/images/gallery_grapes_apples_citrus_1796961738427.jpg",
    alt: "Green and black grapes, crisp red apples, and vibrant oranges with green leaves",
    title: "Vineyard Grapes, Apples & Citrus",
    subtitle: "Sorted bunches and bright citrus lots",
    enquiryPrompt:
      "Hello NATHSEVA TRADERS, I would like to enquire about Nashik Grapes, Apples, and Nagpur Oranges.",
    spanClass: "md:col-span-5 aspect-[4/3] md:aspect-auto",
  },
  {
    id: "tropical-harvest",
    src: "/src/assets/images/gallery_tropical_harvest_1796961740301.jpg",
    alt: "Yellow bananas, golden pineapple, sliced crimson watermelon, pink guava, and custard apple",
    title: "Tropical & Melon Selection",
    subtitle: "Bananas, pineapple, watermelon, guava & sitaphal",
    enquiryPrompt:
      "Hello NATHSEVA TRADERS, I would like to enquire about your Tropical & Melon fruit varieties.",
    spanClass: "md:col-span-5 aspect-[4/3] md:aspect-auto",
  },
  {
    id: "orchard-harvest-crates",
    src: "/src/assets/images/about_farm_harvest_crates_1796961739524.jpg",
    alt: "Freshly harvested wooden fruit crates in a sunlit farm pavilion",
    title: "Farm-Side Grading & Packing",
    subtitle: "Freshly harvested crates prepared for dispatch",
    enquiryPrompt:
      "Hello NATHSEVA TRADERS, I would like to enquire about bulk crate availability.",
    spanClass: "md:col-span-7 aspect-[16/10]",
  },
  {
    id: "floating-3d-medley",
    src: "/src/assets/images/hero_3d_fruit_cluster_1796961738239.jpg",
    alt: "Dynamic 3D studio showcase of apples, mangoes, bananas, grapes, oranges, and pomegranates",
    title: "Mixed Seasonal Assortment",
    subtitle: "Six core varieties in peak seasonal freshness",
    enquiryPrompt:
      "Hello NATHSEVA TRADERS, I would like to enquire about a mixed seasonal fruit assortment.",
    spanClass: "md:col-span-6 aspect-[16/10]",
  },
  {
    id: "orchard-sunrise",
    src: "/src/assets/images/hero_farm_landscape_1796961738151.jpg",
    alt: "Golden hour sunrise over terraced green fruit orchards in Maharashtra",
    title: "Maharashtra Orchard Foothills",
    subtitle: "Where healthy seasonal fruit cultivation begins",
    enquiryPrompt:
      "Hello NATHSEVA TRADERS, I would like to enquire about current farm-direct arrivals.",
    spanClass: "md:col-span-6 aspect-[16/10]",
  },
];

interface FruitGalleryProps {
  onEnquire: (message: string) => void;
}

export const FruitGallery: React.FC<FruitGalleryProps> = ({ onEnquire }) => {
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FAF9F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A6B06]">
            Visual Showcase
          </p>
          <h2
            className="font-display font-bold text-[#041F15] mt-2 tracking-tight"
            style={{
              fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)",
              textWrap: "balance",
            }}
          >
            Fruit Gallery
          </h2>
          <p className="text-base text-[#354E43] mt-3 leading-relaxed">
            A closer look at our orchard harvests, seasonal fruit groupings, and
            farm-sorted freshness. Click any photograph to inspect in full detail.
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden bg-[#073323] border border-[#041F15]/10 shadow-sm ${item.spanClass}`}
            >
              {!failedImages[item.id] ? (
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                  }
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#073323] to-[#041F15]">
                  <span className="font-display text-lg text-[#FDE047]">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#C7DDD2] mt-1">
                    {item.subtitle}
                  </span>
                </div>
              )}

              {/* Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#041F15]/90 via-[#041F15]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />

              {/* Caption & Interactive Controls */}
              <figcaption className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#FAF9F5]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D3E4DC] mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={`View ${item.title} full size`}
                    onClick={() => setLightboxItem(item)}
                    className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-sm text-[#FAF9F5] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Enquire about ${item.title}`}
                    onClick={() => onEnquire(item.enquiryPrompt)}
                    className="w-9 h-9 rounded-lg bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 bg-[#041F15]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#073323] border border-[#EAB308]/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#041F15]/80 hover:bg-[#041F15] text-[#FAF9F5] flex items-center justify-center border border-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] bg-[#041F15]">
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#073323]">
              <div>
                <h3 className="font-display text-xl font-bold text-[#FAF9F5]">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-[#D3E4DC] mt-0.5">
                  {lightboxItem.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const prompt = lightboxItem.enquiryPrompt;
                  setLightboxItem(null);
                  onEnquire(prompt);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
