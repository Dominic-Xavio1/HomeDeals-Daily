"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Bath, Bed, MapPin, Maximize2, Phone, X } from "lucide-react";
import { motion } from "framer-motion";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { formatUsdPrice, getPropertyTypeLabel } from "@/lib/format";

const PROP_TABS = ["All", "For Sale", "For Rent", "Commercial"];

function PropertyCard({ deal, onSelect, index }) {
  const {
    title,
    location,
    price,
    original_price,
    price_period,
    property_type,
    beds,
    baths,
    area_sqm,
    image_urls,
    tag,
  } = deal;

  const typeLabel = getPropertyTypeLabel(property_type);
  const primaryImage = image_urls?.[0] || "/logo1.png";
  const hasDiscount =
    original_price !== null &&
    original_price !== undefined &&
    original_price > price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}
      onClick={onSelect}
      className="group rounded-2xl overflow-hidden cursor-pointer bg-[#1A2535]/80 backdrop-blur-md border border-white/10 hover:border-[#F5A623]/45 hover:-translate-y-1 transition-all duration-300 shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
    >
      <div className="relative h-[220px] overflow-hidden bg-[#101827]">
        <ImageWithFallback
          src={primaryImage}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-colors duration-300" />
        <div className="absolute top-4 left-4">
          <span className="text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded bg-[#F5A623] text-[#101827]">
            {tag}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1 rounded text-white bg-[#101827]/80 backdrop-blur-sm border border-white/15">
            {typeLabel}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-1.5 text-white/45 text-[11px] mb-2">
          <MapPin size={11} className="text-[#F5A623]" />
          {location}
        </div>
        <h3
          className="text-white text-base font-semibold leading-snug mb-4"
          style={{ fontFamily: "'Tenor Sans', serif" }}
        >
          {title}
        </h3>

        <div className="flex gap-4 text-white/45 text-[11px] pb-4 mb-4 border-b border-white/10">
          {beds !== null && beds !== undefined && (
            <>
              <span className="flex items-center gap-1.5">
                <Bed size={12} /> {beds} Beds
              </span>
              {baths !== null && baths !== undefined && (
                <span className="flex items-center gap-1.5">
                  <Bath size={12} /> {baths} Baths
                </span>
              )}
            </>
          )}
          {area_sqm !== null && area_sqm !== undefined && (
            <span className="flex items-center gap-1.5">
              <Maximize2 size={12} /> {area_sqm} m²
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div>
            <span
              className="text-xl font-bold text-[#F5A623]"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              {formatUsdPrice(price)}
            </span>
            {price_period && (
              <span className="text-white/45 text-sm ml-0.5">{price_period}</span>
            )}
            {hasDiscount && (
              <div className="text-white/35 text-xs line-through">
                {formatUsdPrice(original_price)}
                {price_period}
              </div>
            )}
          </div>
          <Link
            href={`/properties/${deal.id}`}
            prefetch={false}
            onClick={(e) => e.stopPropagation()}
            className="text-[9px] tracking-[0.18em] uppercase font-bold px-4 py-2 rounded-lg border border-[#F5A623]/70 text-[#F5A623] group-hover:bg-[#F5A623] group-hover:text-[#101827] transition-colors duration-200 cursor-pointer"
          >
            Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function PropertyDetailModal({ deal, onClose }) {
  const images = deal.image_urls?.length ? deal.image_urls : ["/logo1.png"];
  const [activeIdx, setActiveIdx] = useState(0);
  const hasDiscount =
    deal.original_price !== null &&
    deal.original_price !== undefined &&
    deal.original_price > deal.price;
  const whatsappText = `Hi! I'm interested in "${deal.title}" (${deal.location}) listed at ${formatUsdPrice(deal.price)}${deal.price_period || ""}. Is it still available?`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="w-full max-w-3xl my-8 overflow-hidden rounded-2xl bg-[#1A2535] border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[300px] sm:h-[380px] bg-[#101827]">
          <ImageWithFallback
            src={images[activeIdx]}
            alt={deal.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-[#101827]/80 backdrop-blur-md border border-white/15 text-white hover:text-[#F5A623] transition-colors cursor-pointer"
            aria-label="Close property details"
          >
            <X size={18} />
          </button>
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded bg-[#F5A623] text-[#101827]">
              {deal.tag}
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-3 py-1 rounded text-white bg-[#101827]/85 backdrop-blur-sm border border-white/10">
              {getPropertyTypeLabel(deal.property_type)}
            </span>
          </div>
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 p-3 overflow-x-auto bg-[#101827] border-b border-white/10">
            {images.map((img, i) => (
              <button
                key={`${img}-${i}`}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`w-16 h-12 rounded flex-shrink-0 overflow-hidden border-2 transition-opacity ${
                  activeIdx === i
                    ? "border-[#F5A623] opacity-100"
                    : "border-transparent opacity-55 hover:opacity-85"
                }`}
              >
                <ImageWithFallback
                  src={img}
                  alt={`${deal.title} ${i + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
            <div>
              <div className="flex items-center gap-1.5 text-white/50 text-xs mb-1.5">
                <MapPin size={12} className="text-[#F5A623]" />
                {deal.location}
              </div>
              <h3
                className="text-white text-2xl"
                style={{ fontFamily: "'Tenor Sans', serif" }}
              >
                {deal.title}
              </h3>
            </div>
            <div className="sm:text-right">
              <div
                className="text-2xl font-bold text-[#F5A623]"
                style={{ fontFamily: "'Tenor Sans', serif" }}
              >
                {formatUsdPrice(deal.price)}
                {deal.price_period && (
                  <span className="text-white/45 text-sm ml-0.5">
                    {deal.price_period}
                  </span>
                )}
              </div>
              {hasDiscount && (
                <div className="text-white/35 text-sm line-through">
                  {formatUsdPrice(deal.original_price)}
                  {deal.price_period}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-white/65 text-xs py-4 mb-5 border-y border-white/10">
            {deal.beds !== null && deal.beds !== undefined && (
              <span className="flex items-center gap-1.5">
                <Bed size={13} className="text-[#F5A623]" /> {deal.beds} Bedrooms
              </span>
            )}
            {deal.baths !== null && deal.baths !== undefined && (
              <span className="flex items-center gap-1.5">
                <Bath size={13} className="text-[#F5A623]" /> {deal.baths} Bathrooms
              </span>
            )}
            {deal.area_sqm !== null && deal.area_sqm !== undefined && (
              <span className="flex items-center gap-1.5">
                <Maximize2 size={13} className="text-[#F5A623]" /> {deal.area_sqm} m²
              </span>
            )}
          </div>

          <p className="text-white/65 text-sm leading-relaxed mb-7">
            {deal.description ||
              "Contact our Kigali specialists for full floor plans, private viewing schedules, and ownership documentation."}
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/250780367259?text=${encodeURIComponent(whatsappText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3.5 px-6 rounded-lg text-[11px] tracking-[0.18em] uppercase font-bold flex items-center justify-center gap-2 bg-[#F5A623] text-[#101827] hover:bg-[#E09612] transition-colors"
            >
              <Phone size={13} /> Enquire on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClose}
              className="py-3.5 px-6 rounded-lg text-[11px] tracking-[0.18em] uppercase font-semibold text-white/70 hover:text-white border border-white/15 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function PropertiesSection({
  deals,
  loading,
  error,
  onRetry,
  tab,
  setTab,
  searchQuery,
  setSearchQuery,
  onSelectDeal,
}) {
  const q = searchQuery.trim().toLowerCase();
  const filtered = deals.filter((p) => {
    if (tab === "For Sale" && p.property_type !== "sale") return false;
    if (tab === "For Rent" && p.property_type !== "rent") return false;
    if (tab === "Commercial" && p.property_type !== "commercial") return false;
    if (q) {
      const haystack =
        `${p.title} ${p.location} ${p.description} ${p.tag}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  return (
    <section id="properties" className="relative z-10 py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-[#F5A623]" />
              <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-[#F5A623]">
                Featured Properties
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
              Handpicked Listings
              <br />
              <span className="text-[#F5A623]">Across Kigali</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="flex gap-1 p-1 rounded-xl bg-[#1A2535]/80 backdrop-blur-md border border-white/10 self-start md:self-auto flex-shrink-0">
              {PROP_TABS.map((t) => {
                const active = tab === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`relative px-4 py-2 rounded-lg text-[10px] tracking-[0.18em] uppercase font-semibold transition-colors cursor-pointer ${
                      active
                        ? "text-[#101827]"
                        : "text-white/50 hover:text-white/80"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="properties-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#F5A623]"
                      />
                    )}
                    <span className="relative z-10">{t}</span>
                  </button>
                );
              })}
            </div>

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="inline-flex items-center gap-1.5 text-[11px] text-white/65 hover:text-white transition-colors cursor-pointer"
              >
                <span>Filtered by &ldquo;{searchQuery}&rdquo;</span>
                <X size={12} className="text-[#F5A623]" />
              </button>
            )}
          </div>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="animate-pulse rounded-2xl overflow-hidden bg-[#1A2535]/60 border border-white/10"
              >
                <div className="h-[220px] bg-white/[0.04]" />
                <div className="p-6 space-y-4">
                  <div className="h-3 w-28 bg-white/[0.06] rounded" />
                  <div className="h-5 w-48 bg-white/[0.08] rounded" />
                  <div className="h-4 w-36 bg-white/[0.05] rounded" />
                  <div className="h-7 w-24 bg-white/[0.08] rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="p-10 text-center rounded-2xl bg-[#1A2535]/80 backdrop-blur-md border border-[#F5A623]/25">
            <p
              className="text-white text-base mb-2"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              Unable to load live listings
            </p>
            <p className="text-white/45 text-sm mb-5">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="px-6 py-2.5 rounded-lg text-[10px] tracking-[0.18em] uppercase font-bold bg-[#F5A623] text-[#101827] hover:bg-[#E09612] transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-[#1A2535]/80 backdrop-blur-md border border-white/10">
            <p
              className="text-white text-lg mb-2"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              No matching properties available
            </p>
            <p className="text-white/45 text-sm">
              {searchQuery || tab !== "All"
                ? "Try clearing your filters or check back soon for new Kigali listings."
                : "New verified listings are being added shortly."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <PropertyCard
                key={p.id}
                deal={p}
                index={i}
                onSelect={() => onSelectDeal(p)}
              />
            ))}
          </div>
        )}

        <div className="mt-14 flex justify-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-9 py-4 rounded-xl text-[11px] tracking-[0.18em] uppercase font-semibold border border-[#F5A623]/40 bg-[#1A2535]/70 backdrop-blur-md text-white hover:bg-[#F5A623] hover:text-[#101827] hover:border-[#F5A623] transition-all duration-200"
          >
            Enquire About All Properties <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
