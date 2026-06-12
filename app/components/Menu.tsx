"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MENU, MENU_CATEGORIES, type MenuCategory } from "@/app/lib/data";
import { Reveal } from "./ui/Reveal";

const TAG_COLORS: Record<string, string> = {
  Hot: "229, 9, 20",
  Popular: "57, 255, 20",
  New: "34, 211, 238",
};

export default function Menu() {
  const [cat, setCat] = useState<MenuCategory>("Snacks");
  const items = MENU.filter((m) => m.category === cat);

  return (
    <section id="menu" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="mb-10 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Refuel</span>
        <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
          The <span className="text-neon">Cafe</span> Menu
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Fuel the session without leaving your seat. Delivered hot to your station.
        </p>
      </Reveal>

      {/* tabs with animated underline */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-1.5">
        {MENU_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              cat === c ? "text-charcoal" : "text-white/60 hover:text-white"
            }`}
          >
            {cat === c && (
              <motion.span
                layoutId="menu-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 -z-10 rounded-full bg-neon"
                style={{ boxShadow: "0 0 22px -4px rgba(57,255,20,0.7)" }}
              />
            )}
            {c}
          </button>
        ))}
      </div>

      {/* items */}
      <AnimatePresence mode="wait">
        <motion.div
          key={cat}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {items.map((item) => (
            <div
              key={item.name}
              className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-surface px-5 py-4 transition-colors hover:border-white/20 hover:bg-[#262626]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-base font-bold text-white">{item.name}</h3>
                  {item.tag && (
                    <span
                      className="rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider"
                      style={{
                        color: `rgb(${TAG_COLORS[item.tag]})`,
                        background: `rgba(${TAG_COLORS[item.tag]}, 0.14)`,
                      }}
                    >
                      {item.tag}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-sm text-white/50">{item.desc}</p>
              </div>
              {/* neon price tag */}
              <span className="shrink-0 rounded-lg border border-neon/40 bg-neon/10 px-3 py-1.5 font-display text-sm font-bold text-neon shadow-[0_0_16px_-6px_rgba(57,255,20,0.7)]">
                {item.price}
              </span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
