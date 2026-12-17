"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MapPin, Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const Hero3DStage = dynamic(() => import("./Hero3DStage"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[420px] lg:min-h-[540px] flex items-center justify-center rounded-2xl bg-[#1A2535]/40 border border-white/10">
      <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/40">
        <span className="w-2 h-2 rounded-full bg-[#F5A623] animate-pulse" />
        Loading 3D Villa Showcase
      </div>
    </div>
  ),
});

const HERO_TABS = ["For Sale", "For Rent", "Commercial"];

export default function HeroSection({ onSearch }) {
  const [tab, setTab] = useState("For Sale");
  const [loc, setLoc] = useState("");
  const [focused, setFocused] = useState(false);

  const triggerSearch = () => {
    if (onSearch) onSearch(tab, loc);
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left / Balanced Hero Typography & AI Studio Command Bar */}
          <div className="lg:col-span-6">
            {/* <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1A2535]/80 backdrop-blur-md border border-white/10 mb-7"
            >
              <Sparkles size={12} className="text-[#F5A623]" />
              <span className="text-[10px] tracking-[0.26em] uppercase font-semibold text-[#F5A623]">
                Rwanda&apos;s Premier Real Estate Partner
              </span>
            </motion.div> */}

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-white mb-6"
              style={{
                fontSize: "clamp(2.75rem, 5.2vw, 4.75rem)",
                lineHeight: 1.04,
                fontFamily: "'google-sans', sans-serif",
                fontWeight: 400,
              }}
            >
              Find Your <br />
              <span className="text-[#F5A623]">Perfect Home</span>
              <br />
              in Kigali
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="text-white/60 text-base leading-relaxed mb-9 max-w-[490px]"
            >
              From architectural villas to modern apartments — every listing verified, every price transparent. Explore Kigali&apos;s finest addresses.
            </motion.p>

            {/* AI Studio Floating Glass Search / Command Bar */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className={`rounded-xl bg-[#1A2535]/80 backdrop-blur-md border transition-all duration-300 ${
                focused
                  ? "border-[#F5A623]/60 shadow-[0_0_36px_rgba(245,166,35,0.16)]"
                  : "border-white/10 shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
              }`}
            >
              <div className="flex items-center gap-1 px-2 pt-2 border-b border-white/10">
                {HERO_TABS.map((t) => {
                  const active = tab === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`relative px-4 py-2.5 text-[10px] tracking-[0.2em] uppercase font-semibold transition-colors ${
                        active ? "text-[#F5A623]" : "text-white/45 hover:text-white/75"
                      }`}
                    >
                      {t}
                      {active && (
                        <motion.span
                          layoutId="hero-tab-underline"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#F5A623] rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 p-2.5">
                <div className="flex-1 flex items-center gap-3 px-3 py-2">
                  <MapPin size={15} className="text-[#F5A623] flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Location — e.g. Nyarutarama, Kimihurura"
                    value={loc}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    onChange={(e) => setLoc(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") triggerSearch();
                    }}
                    className="w-full bg-transparent text-white placeholder-white/30 text-sm outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={triggerSearch}
                  className="flex items-center gap-2 px-5 py-3 rounded-lg text-[10px] tracking-[0.18em] uppercase font-bold bg-[#F5A623] text-[#101827] hover:bg-[#E09612] transition-colors flex-shrink-0 cursor-pointer"
                >
                  <Search size={13} /> Search
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive 3D Procedural Luxury Villa + Particle Wave */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15 }}
            className="lg:col-span-6 h-[430px] sm:h-[500px] lg:h-[580px] relative rounded-2xl overflow-hidden border border-white/10 bg-[#101827]/55 backdrop-blur-sm"
          >
            <Hero3DStage />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
