"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const STATS = [
  { value: 500, suffix: "+", label: "Verified Properties" },
  { value: 50, suffix: "+", label: "Kigali Districts" },
  { value: 300, suffix: "+", label: "Happy Clients" },
  { value: 24, suffix: "-Hour", label: "Response Guarantee" },
];

function useCounter(target, run, duration = 1500) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!run) return;
    let start = null;
    let rafId = 0;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(ease * target));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [run, target, duration]);
  return count;
}

function StatItem({ value, suffix, label, run, index }) {
  const count = useCounter(value, run);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="text-center py-8 px-6"
    >
      <div
        className="text-3xl sm:text-4xl font-bold leading-none mb-2 text-[#F5A623]"
        style={{ fontFamily: "'Tenor Sans', serif" }}
      >
        {count}
        {suffix}
      </div>
      <div className="text-white/45 text-[10px] tracking-[0.22em] uppercase">
        {label}
      </div>
    </motion.div>
  );
}

export default function StatsBar() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative z-10 px-6 lg:px-10 py-6">
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#16181D]/80 backdrop-blur-md border border-white/10 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
        {STATS.map((stat, i) => (
          <StatItem key={stat.label} {...stat} run={inView} index={i} />
        ))}
      </div>
    </section>
  );
}
