"use client";

import { useEffect, useState } from "react";
import AmbientStarfield from "@/components/landing/AmbientStarfield";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import StatsBar from "@/components/landing/StatsBar";
import ServicesSection from "@/components/landing/ServicesSection";
import PropertiesSection, {
  PropertyDetailModal,
} from "@/components/landing/PropertiesSection";
import AboutSection from "@/components/landing/AboutSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

export default function App({ initialDeals = [] }) {
  const [deals, setDeals] = useState(initialDeals);
  const [loadingDeals, setLoadingDeals] = useState(initialDeals.length === 0);
  const [dealsError, setDealsError] = useState("");
  const [propTab, setPropTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDeal, setSelectedDeal] = useState(null);

  const loadDeals = async () => {
    setLoadingDeals(true);
    setDealsError("");
    try {
      const res = await fetch("/api/deals", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setDealsError(data.error || "Failed to load property deals.");
        return;
      }
      setDeals(Array.isArray(data.deals) ? data.deals : []);
    } catch {
      setDealsError("Unable to reach the listings server.");
    } finally {
      setLoadingDeals(false);
    }
  };

  useEffect(() => {
    if (initialDeals.length === 0) {
      loadDeals();
    }
  }, []);

  const handleHeroSearch = (tab, location) => {
    setPropTab(tab);
    setSearchQuery(location);
    const el = document.getElementById("properties");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="relative min-h-screen"
      style={{
        background: "#101827",
        fontFamily: "'google-sans', sans-serif",
        color: "#F5F5F0",
      }}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #101827; }
        ::-webkit-scrollbar-thumb { background: #F5A623; border-radius: 2px; }
        ::selection { background: rgba(245,166,35,0.28); color: #F5F5F0; }
        input:-webkit-autofill,
        input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #1A2535 inset;
          -webkit-text-fill-color: #F5F5F0;
        }
      `}</style>

      <AmbientStarfield />
      <Navbar />
      <main className="relative z-10">
        <HeroSection onSearch={handleHeroSearch} />
        <StatsBar />
        <ServicesSection />
        <PropertiesSection
          deals={deals}
          loading={loadingDeals}
          error={dealsError}
          onRetry={loadDeals}
          tab={propTab}
          setTab={setPropTab}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onSelectDeal={setSelectedDeal}
        />
        <AboutSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />

      {selectedDeal && (
        <PropertyDetailModal
          deal={selectedDeal}
          onClose={() => setSelectedDeal(null)}
        />
      )}
    </div>
  );
}
