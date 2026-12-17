"use client";

import { ArrowRight, Briefcase, Building2, Home, Key } from "lucide-react";
import { motion } from "framer-motion";

const SERVICES = [
  {
    icon: Home,
    title: "Apartments for Rent",
    desc: "Verified furnished and unfurnished apartments across Kigali's premier neighborhoods.",
  },
  {
    icon: Building2,
    title: "Houses & Villas",
    desc: "Standalone luxury homes and gated villas with contemporary finishes and privacy.",
  },
  {
    icon: Key,
    title: "Property Sales",
    desc: "Transparent acquisition advisory to secure high-value real estate at fair market rates.",
  },
  {
    icon: Briefcase,
    title: "Commercial Properties",
    desc: "Prime office spaces, retail units, and commercial hubs built for growing businesses.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="relative z-10 py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#F5A623]" />
            <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-[#F5A623]">
              Our Services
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
            Everything You Need
            <br />
            <span className="text-[#F5A623]">Under One Roof</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-lg leading-relaxed text-sm">
            Focused real estate services across Kigali — tailored to buyers, tenants, and investors seeking verified value.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map(({ icon: Icon, title, desc }, i) => (
            <motion.a
              key={title}
              href="#contact"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              className="group p-7 rounded-2xl bg-[#1A2535]/80 backdrop-blur-md border border-white/10 hover:border-[#F5A623]/45 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6 border border-white/10 bg-[#101827]/70 group-hover:border-[#F5A623]/50 transition-colors">
                  <Icon
                    size={20}
                    className="text-white/60 group-hover:text-[#F5A623] transition-colors"
                  />
                </div>
                <h3
                  className="text-white text-base font-semibold mb-2.5"
                  style={{ fontFamily: "'Tenor Sans', serif" }}
                >
                  {title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed line-clamp-2">
                  {desc}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase font-semibold text-white/35 group-hover:text-[#F5A623] transition-colors">
                Enquire <ArrowRight size={11} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
