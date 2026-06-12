"use client";

import { motion } from "motion/react";
import { AMENITIES } from "@/app/lib/data";
import { Reveal, Stagger, itemVariants } from "./ui/Reveal";
import type { CSSVars } from "@/app/lib/css";

// per-card accent rotation (kept off the charcoal base, glow only)
const ACCENTS = ["57, 255, 20", "34, 211, 238", "168, 85, 247", "255, 122, 0", "0, 224, 143", "229, 9, 20"];

const ICONS: Record<string, React.ReactNode> = {
  wifi: (
    <>
      <path d="M2 8.5a16 16 0 0 1 20 0" />
      <path d="M5 12a11 11 0 0 1 14 0" />
      <path d="M8.5 15.5a6 6 0 0 1 7 0" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  snow: (
    <>
      <path d="M12 2v20M4 6l16 12M20 6 4 18" />
      <path d="M12 5 9 8M12 5l3 3M12 19l-3-3M12 19l3-3" />
    </>
  ),
  console: (
    <>
      <path d="M7 8h10a5 5 0 0 1 5 5 4 4 0 0 1-7 3l-1-1H9l-1 1a4 4 0 0 1-7-3 5 5 0 0 1 5-5Z" />
      <path d="M6 12v3M4.5 13.5h3" />
      <circle cx="16" cy="12.5" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="18" cy="14.5" r="0.8" fill="currentColor" stroke="none" />
    </>
  ),
  snack: (
    <>
      <path d="M5 9h12v2a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6V9Z" />
      <path d="M17 10h2a2 2 0 0 1 0 4h-2" />
      <path d="M8 6c0-1 1-1 1-2M11 6c0-1 1-1 1-2M14 6c0-1 1-1 1-2" />
    </>
  ),
  stream: (
    <>
      <rect x="2" y="5" width="14" height="11" rx="2" />
      <path d="m22 7-6 4 6 4V7Z" />
      <circle cx="9" cy="10.5" r="2" />
    </>
  ),
  chair: (
    <>
      <path d="M6 4v7h12V4M6 11h12l1 5H5l1-5Z" />
      <path d="M7 16v4M17 16v4" />
    </>
  ),
};

export default function Amenities() {
  return (
    <section id="amenities" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">The Lounge</span>
        <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
          Built for the <span className="text-neon">Grind</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Everything dialled in so you can focus on the only thing that matters —
          the dub.
        </p>
      </Reveal>

      <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {AMENITIES.map((a, i) => {
          const glow = ACCENTS[i % ACCENTS.length];
          return (
            <motion.div
              key={a.title}
              variants={itemVariants}
              whileHover={{ y: -6, boxShadow: `0 16px 40px -16px rgba(${glow}, 0.6)` }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              style={{ "--glow": glow } as CSSVars}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-6"
            >
              <div
                aria-hidden
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `rgba(${glow}, 0.35)` }}
              />
              <div
                className="relative flex h-12 w-12 items-center justify-center rounded-xl border"
                style={{ borderColor: `rgba(${glow},0.4)`, background: `rgba(${glow},0.1)`, color: `rgb(${glow})` }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[a.icon]}
                </svg>
              </div>
              <h3 className="relative mt-4 font-display text-lg font-bold text-white">{a.title}</h3>
              <p className="relative mt-1.5 text-sm text-white/55">{a.desc}</p>
            </motion.div>
          );
        })}
      </Stagger>
    </section>
  );
}
