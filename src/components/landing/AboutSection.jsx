"use client";

import { Check, Phone } from "lucide-react";
import { motion } from "framer-motion";

const HIGHLIGHTS = [
  "100% Verified Property Listings",
  "Expert Local Kigali Market Knowledge",
  "Transparent Pricing — No Hidden Fees",
];

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#F5A623]" />
            <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-[#F5A623]">
              Why Choose Us
            </span>
          </div>

          <h2
            className="text-white"
            style={{
              fontSize: "clamp(2rem, 3.8vw, 3.1rem)",
              fontFamily: "'Tenor Sans', serif",
              fontWeight: 400,
              lineHeight: 1.08,
            }}
          >
            We Don&apos;t Just Find You A Home.
            <br />
            <span className="text-[#F5A623]">We Find You Peace of Mind.</span>
          </h2>

          <p className="text-white/55 mt-6 mb-9 leading-relaxed text-sm max-w-[480px]">
            At Home Deals Daily, every listing is vetted in person, every agent is trained, and every client receives transparent guidance from first viewing to keys in hand.
          </p>

          <div className="space-y-4 mb-10">
            {HIGHLIGHTS.map((item) => (
              <div key={item} className="flex items-center gap-4">
                <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 bg-[#F5A623]">
                  <Check size={12} className="text-[#0B0C0E]" strokeWidth={3} />
                </div>
                <span className="text-white/75 text-sm">{item}</span>
              </div>
            ))}
          </div>

          <a
            href="https://wa.me/250780367259"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl text-[11px] tracking-[0.16em] uppercase font-bold bg-[#F5A623] text-[#0B0C0E] hover:bg-[#E09612] transition-colors"
          >
            <Phone size={13} /> Talk to an Expert
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div
            className="overflow-hidden rounded-2xl border border-white/10"
            style={{ aspectRatio: "4/5" }}
          >
            <img
              src="https://images.unsplash.com/photo-1750420556288-d0e32a6f517b?w=760&h=960&fit=crop&auto=format"
              alt="Modern luxury bedroom interior"
              className="w-full h-full object-cover brightness-90"
            />
          </div>

          <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl bg-[#16181D]/90 backdrop-blur-md border border-[#F5A623]/35 hidden md:block min-w-[210px] shadow-2xl">
            <div
              className="text-[2.5rem] font-bold leading-none mb-1 text-[#F5A623]"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              7+
            </div>
            <div className="text-white text-sm font-semibold mb-0.5">
              Years of Experience
            </div>
            <div className="text-white/45 text-xs">
              Kigali Real Estate Market
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
