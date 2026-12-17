"use client";

import { useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Buy a Property",
    message: "",
  });

  const set = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const msg = `Hi! My name is ${form.name}.\n\nI'm interested in: ${form.interest}\n\nMessage: ${form.message}\n\nContact me at:\nEmail: ${form.email}\nPhone: ${form.phone}`;
    window.open(
      `https://wa.me/250780367259?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const inputClass =
    "w-full rounded-lg bg-[#101827]/70 border border-white/10 text-white px-4 py-3 text-sm outline-none placeholder-white/25 transition-all duration-200 focus:border-[#F5A623] focus:ring-1 focus:ring-[#F5A623]/35";

  return (
    <section id="contact" className="relative z-10 py-24 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#F5A623]" />
            <span className="text-[10px] tracking-[0.28em] uppercase font-semibold text-[#F5A623]">
              Get In Touch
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
            Let&apos;s Find Your
            <br />
            <span className="text-[#F5A623]">Dream Property</span>
          </h2>

          <p className="text-white/50 mt-5 mb-10 leading-relaxed text-sm max-w-md">
            Ready to take the next step? Our Kigali property experts are standing by via WhatsApp, email, or the form below.
          </p>

          <div className="space-y-6">
            <a href="tel:+250780367259" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#F5A623] text-[#101827]">
                <Phone size={17} />
              </div>
              <div>
                <div className="text-white/40 text-[10px] tracking-[0.22em] uppercase mb-0.5">
                  Phone / WhatsApp
                </div>
                <div
                  className="text-white font-semibold group-hover:text-[#F5A623] transition-colors"
                  style={{ fontFamily: "'Tenor Sans', serif" }}
                >
                  +250 780 367 259
                </div>
              </div>
            </a>

            <a
              href="mailto:homedealsdaily@gmail.com"
              className="flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border border-[#F5A623]/40 bg-[#1A2535]/80 text-[#F5A623]">
                <Mail size={17} />
              </div>
              <div>
                <div className="text-white/40 text-[10px] tracking-[0.22em] uppercase mb-0.5">
                  Email
                </div>
                <div
                  className="text-white font-semibold group-hover:text-[#F5A623] transition-colors text-sm"
                  style={{ fontFamily: "'Tenor Sans', serif" }}
                >
                  homedealsdaily@gmail.com
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10 bg-[#1A2535]/80 text-white/50">
                <MapPin size={17} />
              </div>
              <div>
                <div className="text-white/40 text-[10px] tracking-[0.22em] uppercase mb-0.5">
                  Location
                </div>
                <div
                  className="text-white font-semibold"
                  style={{ fontFamily: "'Tenor Sans', serif" }}
                >
                  Kigali, Rwanda
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-3">
            {[
              {
                label: "Facebook",
                href: "https://facebook.com/homedealsdaily",
                icon: Facebook,
              },
              {
                label: "Instagram",
                href: "https://instagram.com/home.dealsdaily",
                icon: Instagram,
              },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-lg text-[10px] tracking-[0.18em] uppercase font-semibold border border-white/10 bg-[#1A2535]/80 backdrop-blur-md text-white/60 hover:bg-[#F5A623] hover:text-[#101827] hover:border-[#F5A623] transition-all duration-200"
              >
                <Icon size={13} /> {label}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          <form
            onSubmit={submit}
            className="p-7 sm:p-8 rounded-2xl space-y-5 bg-[#1A2535]/80 backdrop-blur-md border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.45)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/45 text-[10px] tracking-[0.22em] uppercase mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={set}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-white/45 text-[10px] tracking-[0.22em] uppercase mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={set}
                  placeholder="+250 ..."
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-white/45 text-[10px] tracking-[0.22em] uppercase mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={set}
                placeholder="your@email.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-white/45 text-[10px] tracking-[0.22em] uppercase mb-2">
                I&apos;m Interested In
              </label>
              <select
                name="interest"
                value={form.interest}
                onChange={set}
                className={`${inputClass} cursor-pointer`}
              >
                {[
                  "Buy a Property",
                  "Rent a Property",
                  "Sell My Property",
                  "Property Investment",
                  "Property Management",
                  "Airbnb Management",
                  "Real Estate Consultation",
                ].map((o) => (
                  <option key={o} value={o} className="bg-[#1A2535]">
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white/45 text-[10px] tracking-[0.22em] uppercase mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={set}
                rows={4}
                placeholder="Tell us what you're looking for — location, budget, requirements..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl text-[11px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2.5 bg-[#F5A623] text-[#101827] hover:bg-[#E09612] transition-colors cursor-pointer"
            >
              <Phone size={13} /> Send via WhatsApp
            </button>

            <p className="text-white/30 text-[11px] text-center">
              Your message will open in WhatsApp · +250 780 367 259
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
