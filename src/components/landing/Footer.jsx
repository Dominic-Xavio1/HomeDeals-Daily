"use client";

import { ChevronUp, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoImg from "@/imports/IMG-20260704-WA0001.jpg";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative z-10 bg-[#0B0C0E]/95 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-14">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <ImageWithFallback
                src={logoImg}
                alt="Home Deals Daily logo"
                className="w-12 h-12 rounded-full object-cover ring-1 ring-[#F5A623]/30"
              />
              <div>
                <div className="text-white font-bold text-[17px] leading-none">
                  Home<span className="text-[#F5A623]">Deals</span>Daily
                </div>
                <div className="text-white/35 text-[9px] tracking-[0.24em] uppercase mt-1">
                  Your Trusted Real Estate Partner
                </div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              Quality Properties. Transparent Prices. Trusted Service. Serving Kigali and all of Rwanda — finding you the right home, every time.
            </p>
            <div className="flex gap-2.5">
              {[
                { href: "https://facebook.com/homedealsdaily", icon: Facebook },
                { href: "https://instagram.com/home.dealsdaily", icon: Instagram },
              ].map(({ href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white/45 border border-white/10 hover:border-[#F5A623] hover:text-[#F5A623] transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-[10px] tracking-[0.24em] uppercase mb-5 font-semibold text-[#F5A623]">
              Services
            </div>
            <ul className="space-y-3">
              {[
                "Apartments for Rent",
                "Houses & Villas",
                "Property Sales",
                "Commercial Properties",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/45 text-sm hover:text-white transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-[10px] tracking-[0.24em] uppercase mb-5 font-semibold text-[#F5A623]">
              Contact
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white/45 text-sm">
                <Phone size={13} className="text-[#F5A623] flex-shrink-0" />
                <a href="tel:+250780367259" className="hover:text-white transition-colors">
                  +250 780 367 259
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/45 text-sm">
                <Mail size={13} className="text-[#F5A623] flex-shrink-0" />
                <a
                  href="mailto:homedealsdaily@gmail.com"
                  className="hover:text-white transition-colors break-all"
                >
                  homedealsdaily@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-white/45 text-sm">
                <MapPin size={13} className="text-[#F5A623] flex-shrink-0" />
                <span>Kigali, Rwanda</span>
              </div>
              <div className="pt-2">
                <a
                  href="https://wa.me/250780367259"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-[10px] tracking-[0.16em] uppercase font-bold bg-[#F5A623] text-[#0B0C0E] hover:bg-[#E09612] transition-colors"
                >
                  <Phone size={11} /> WhatsApp Now
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10">
          <span className="text-white/30 text-xs">
            © {new Date().getFullYear()} Home Deals Daily. All rights reserved. Kigali, Rwanda.
          </span>
          <button
            type="button"
            onClick={scrollTop}
            className="w-9 h-9 rounded-lg flex items-center justify-center text-white/45 border border-white/15 hover:bg-[#F5A623] hover:text-[#0B0C0E] hover:border-[#F5A623] transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <ChevronUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
