"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    name: "Jean-Pierre Habimana",
    role: "Property Investor",
    text: "Home Deals Daily found me an incredible villa in Nyarutarama within a week. Their professionalism and market knowledge is unmatched in Kigali.",
  },
  {
    name: "Amina Uwimana",
    role: "Business Owner",
    text: "The commercial space they sourced for our headquarters exceeded all expectations. Fast, reliable, and genuinely invested in our success.",
  },
  {
    name: "David Mutabazi",
    role: "Expatriate Resident",
    text: "Relocating to Kigali from abroad was daunting — Home Deals Daily made finding the perfect home entirely seamless and stress-free.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="relative z-10 py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#F5A623]" />
            <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-[#F5A623]">
              Client Stories
            </span>
            <div className="h-px w-8 bg-[#F5A623]" />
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
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="p-8 rounded-2xl bg-[#16181D]/80 backdrop-blur-md border border-white/10 hover:border-[#F5A623]/35 transition-colors flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={13} fill="#F5A623" color="#F5A623" />
                ))}
              </div>
              <p className="text-white/65 text-sm leading-relaxed italic flex-1 mb-8">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0 bg-[#F5A623] text-[#0B0C0E]"
                  style={{ fontFamily: "'Tenor Sans', serif" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div
                    className="text-white text-sm font-semibold"
                    style={{ fontFamily: "'Tenor Sans', serif" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-white/40 text-[11px]">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
