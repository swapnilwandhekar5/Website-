import { useState, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FruitCatalogue } from "./components/FruitCatalogue";
import { AboutSection } from "./components/AboutSection";
import { WholesaleSection } from "./components/WholesaleSection";
import { FruitGallery } from "./components/FruitGallery";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { EnquiryModal } from "./components/EnquiryModal";

export default function App() {
  const [selectedFruits, setSelectedFruits] = useState<string[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleShopNow = useCallback(() => {
    const el = document.getElementById("catalogue");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleToggleBasket = useCallback((fruitName: string) => {
    setSelectedFruits((prev) =>
      prev.includes(fruitName)
        ? prev.filter((item) => item !== fruitName)
        : [...prev, fruitName]
    );
  }, []);

  const openEnquiryWithMessage = useCallback((customMessage: string) => {
    setModalMessage(customMessage);
    setModalOpen(true);
  }, []);

  const handleEnquireFruit = useCallback(
    (fruitName?: string) => {
      if (fruitName) {
        openEnquiryWithMessage(
          `Hello NATHSEVA TRADERS, I would like to enquire about ${fruitName}. Please share current seasonal availability and rates.`
        );
        return;
      }

      if (selectedFruits.length > 0) {
        openEnquiryWithMessage(
          `Hello NATHSEVA TRADERS, I would like to enquire about the following fruit varieties:\n- ${selectedFruits.join(
            "\n- "
          )}\n\nPlease share current seasonal availability and rates.`
        );
        return;
      }

      openEnquiryWithMessage(
        "Hello NATHSEVA TRADERS, I would like to enquire about your fresh farm-sourced fruits. Please share current availability."
      );
    },
    [selectedFruits, openEnquiryWithMessage]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#082218]">
      <Navbar
        onOpenEnquiry={() => handleEnquireFruit()}
        basketCount={selectedFruits.length}
      />

      <main className="flex-1">
        <HeroSection
          onShopNow={handleShopNow}
          onEnquireFruit={handleEnquireFruit}
        />

        <FruitCatalogue
          selectedFruits={selectedFruits}
          onToggleBasket={handleToggleBasket}
          onEnquireSingle={(name) => handleEnquireFruit(name)}
          onOpenBasketEnquiry={() => handleEnquireFruit()}
        />

        <AboutSection onEnquire={(msg) => openEnquiryWithMessage(msg || "")} />

        <WholesaleSection
          onSubmitWholesale={(msg) => openEnquiryWithMessage(msg)}
        />

        <FruitGallery onEnquire={(msg) => openEnquiryWithMessage(msg)} />

        <ContactSection onEnquire={(msg) => openEnquiryWithMessage(msg)} />
      </main>

      <Footer onOpenEnquiry={() => handleEnquireFruit()} />

      <EnquiryModal
        isOpen={modalOpen}
        initialMessage={modalMessage}
        selectedFruits={selectedFruits}
        onClose={() => setModalOpen(false)}
        onClearBasket={() => setSelectedFruits([])}
      />
    </div>
  );
}
