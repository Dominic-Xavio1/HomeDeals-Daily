"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useRouter } from "next/navigation";
import Link from 'next/link'
const NAV_LINKS = [
  { label: "Properties", href: "#properties" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const handleAdmin = () => {
    router.push("/admin");
  };
  return (
    <nav
      className="fixed top-2 left-2 right-2 z-50 bg-white-900 border-b border-transparent rounded-xl"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 flex-shrink-0 group cursor-pointer">
          <ImageWithFallback
            src="/logo1.png"
            alt="Home Deals Daily"
            className="w-10 h-10 rounded-full object-cover ring-1 ring-[#F5A623]/30 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="hidden sm:block leading-[1.2]">
            <span className="text-white font-bold text-[15px] tracking-wide">
              Home<span className="text-[#F5A623]">Deals</span>
            </span>
            <div className="text-white/45 text-[9px] tracking-[0.28em] uppercase">
              Daily · Kigali
            </div>
          </div>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="relative text-white/65 text-sm tracking-wide hover:text-white transition-colors duration-200 group py-1"
            >
              {label}
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#F5A623] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/250780367259"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[11px] tracking-[0.14em] uppercase font-bold bg-[#F5A623] text-[#101827] hover:bg-[#E09612] transition-colors shadow-[0_0_24px_rgba(245,166,35,0.2)]"
          >
            <Phone size={12} strokeWidth={2.5} />
            WhatsApp Us
          </a>
          <a
            href="/admin"
            className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[11px] tracking-[0.14em] uppercase font-bold bg-[#F5A623] text-[#101827] hover:bg-[#E09612] transition-colors shadow-[0_0_24px_rgba(245,166,35,0.2)]"
            onClick={handleAdmin}
          >
            Admin Login
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden text-white p-2 rounded-lg border border-white/10 bg-[#1A2535]/70 backdrop-blur-md"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#101827]/5 backdrop-blur-xl border-b border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="text-white/75 text-base hover:text-white transition-colors tracking-wide"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
              <a
                href="https://wa.me/250780367259"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 rounded-lg text-[11px] tracking-[0.16em] uppercase font-bold bg-[#F5A623] text-[#101827] mt-2"
              >
                <Phone size={13} /> WhatsApp Us
              </a>
            
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
