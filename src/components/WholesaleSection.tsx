import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { FRUIT_CATALOGUE } from "../data/fruits";

interface WholesaleSectionProps {
  onSubmitWholesale: (message: string) => void;
}

const VOLUME_OPTIONS = [
  "Sample / Mixed Crate Enquiry",
  "10 – 25 Crates",
  "25 – 50 Crates",
  "50+ Crates / Bulk Lot",
];

export const WholesaleSection: React.FC<WholesaleSectionProps> = ({
  onSubmitWholesale,
}) => {
  const [buyerName, setBuyerName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [volume, setVolume] = useState(VOLUME_OPTIONS[1]);
  const [pickedFruits, setPickedFruits] = useState<string[]>([
    "Alphonso Mango",
    "Bhagwa Pomegranate",
  ]);
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState(false);

  const toggleFruit = (name: string) => {
    setPickedFruits((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !city.trim()) {
      setErrorMsg("Please enter your name and city / market location.");
      return;
    }
    if (pickedFruits.length === 0) {
      setErrorMsg("Please select at least one fruit variety for your wholesale enquiry.");
      return;
    }

    setErrorMsg("");
    setSubmittedSummary(true);

    const lines = [
      "Wholesale Enquiry — NATHSEVA TRADERS",
      `Buyer Name: ${buyerName.trim()}`,
      businessName.trim() ? `Business / Mandi: ${businessName.trim()}` : null,
      `City / Destination: ${city.trim()}`,
      `Estimated Volume: ${volume}`,
      `Fruit Varieties: ${pickedFruits.join(", ")}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      "Please share current seasonal availability and trade rates.",
    ].filter(Boolean);

    onSubmitWholesale(lines.join("\n"));
  };

  return (
    <section
      id="wholesale"
      className="py-20 lg:py-28 bg-[#041F15] text-[#FAF9F5] relative overflow-hidden"
    >
      {/* Subtle architectural gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#EAB308]/10 blur-[130px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Guidance Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FDE047]">
              Trade &amp; Bulk Supply
            </p>
            <h2
              className="font-display font-bold text-[#FAF9F5] tracking-tight"
              style={{
                fontSize: "clamp(1.85rem, 3.2vw, 2.75rem)",
                textWrap: "balance",
              }}
            >
              Wholesale Enquiry
            </h2>
            <p className="text-base text-[#D3E4DC] leading-relaxed">
              Partner with NATHSEVA TRADERS for wholesale fruit lots, retail store
              replenishment, hospitality kitchens, or mixed seasonal crates. Build
              your requirement list and send it directly via WhatsApp.
            </p>

            <div className="pt-4 border-t border-white/15 space-y-4 text-sm text-[#C7DDD2]">
              <div>
                <h3 className="font-semibold text-[#FDE047]">
                  01. Select Your Varieties
                </h3>
                <p className="mt-1 leading-relaxed">
                  Pick single varieties or a mixed orchard assortment from our 18
                  catalogue items.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#FDE047]">
                  02. Specify Crate Scale
                </h3>
                <p className="mt-1 leading-relaxed">
                  Share your approximate crate count and destination market so we can
                  confirm current harvest availability.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[#FDE047]">
                  03. Direct Rate Confirmation
                </h3>
                <p className="mt-1 leading-relaxed">
                  Daily market rates and packing formats are shared transparently on
                  your enquiry thread.
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Wholesale Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#073323] border border-[#EAB308]/25 p-6 sm:p-8 shadow-2xl space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ws-name"
                    className="block text-xs font-semibold text-[#FDE047] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="ws-name"
                    type="text"
                    required
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="e.g. Rajesh Patil"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#041F15] border border-white/15 text-sm text-[#FAF9F5] placeholder:text-[#86A396] focus:outline-none focus:border-[#EAB308]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ws-business"
                    className="block text-xs font-semibold text-[#FDE047] mb-1.5"
                  >
                    Shop / Firm Name (Optional)
                  </label>
                  <input
                    id="ws-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Sahyadri Fresh Mart"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#041F15] border border-white/15 text-sm text-[#FAF9F5] placeholder:text-[#86A396] focus:outline-none focus:border-[#EAB308]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ws-city"
                    className="block text-xs font-semibold text-[#FDE047] mb-1.5"
                  >
                    City / Market *
                  </label>
                  <input
                    id="ws-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Pune / Ahilyanagar"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#041F15] border border-white/15 text-sm text-[#FAF9F5] placeholder:text-[#86A396] focus:outline-none focus:border-[#EAB308]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ws-volume"
                    className="block text-xs font-semibold text-[#FDE047] mb-1.5"
                  >
                    Estimated Volume
                  </label>
                  <select
                    id="ws-volume"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#041F15] border border-white/15 text-sm text-[#FAF9F5] focus:outline-none focus:border-[#EAB308]"
                  >
                    {VOLUME_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Multi-Fruit Selector */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#FDE047]">
                    Select Varieties ({pickedFruits.length} selected) *
                  </span>
                  {pickedFruits.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setPickedFruits([])}
                      className="text-xs text-[#C7DDD2] hover:text-[#FDE047] cursor-pointer"
                    >
                      Clear selection
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
                  {FRUIT_CATALOGUE.map((fruit) => {
                    const checked = pickedFruits.includes(fruit.name);
                    return (
                      <button
                        key={fruit.id}
                        type="button"
                        onClick={() => toggleFruit(fruit.name)}
                        aria-pressed={checked}
                        className={`px-3 py-2 rounded-lg text-left text-xs font-medium transition-colors border truncate cursor-pointer ${
                          checked
                            ? "bg-[#EAB308] text-[#041F15] border-[#EAB308] font-semibold"
                            : "bg-[#041F15]/80 text-[#E2ECE7] border-white/10 hover:border-[#EAB308]/50"
                        }`}
                      >
                        {fruit.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ws-notes"
                  className="block text-xs font-semibold text-[#FDE047] mb-1.5"
                >
                  Additional Packing or Grade Notes
                </label>
                <textarea
                  id="ws-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred grade, crate type, or target dispatch date..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#041F15] border border-white/15 text-sm text-[#FAF9F5] placeholder:text-[#86A396] focus:outline-none focus:border-[#EAB308]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#FCA5A5]">
                  {errorMsg}
                </p>
              )}

              {submittedSummary && !errorMsg && (
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[#86EFAC]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Wholesale enquiry brief prepared — review or send via WhatsApp in
                    the enquiry window.
                  </span>
                </p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#EAB308] hover:bg-[#FACC15] text-[#041F15] font-semibold text-sm transition-colors shadow-lg cursor-pointer whitespace-nowrap"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Wholesale Enquiry</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
