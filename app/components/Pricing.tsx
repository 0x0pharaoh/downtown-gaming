"use client";

import { motion } from "motion/react";
import { PACKAGES } from "@/app/lib/data";
import { Reveal } from "./ui/Reveal";
import NeonButton from "./ui/NeonButton";
import type { CSSVars } from "@/app/lib/css";

export default function Pricing() {
  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Packages</span>
        <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
          Slots &amp; <span className="text-neon">Pricing</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Pay by the hour or grab a squad room. No membership, no catch.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {PACKAGES.map((pkg, i) => (
          <Reveal key={pkg.name} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              style={{ "--glow": pkg.rgb } as CSSVars}
              className={`relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface p-7 ${
                pkg.popular ? "neon-border animate-pulse-glow border-transparent" : "border-white/10"
              }`}
            >
              {/* Popular badge with shine sweep */}
              {pkg.popular && (
                <div className="absolute right-0 top-0 overflow-hidden rounded-bl-2xl">
                  <div className="relative bg-neon px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-charcoal">
                    ★ Most Popular
                    <span aria-hidden className="animate-shine absolute inset-0 w-1/3 bg-white/50 blur-md" />
                  </div>
                </div>
              )}

              <h3 className="font-display text-xl font-bold text-white">{pkg.name}</h3>
              <p className="mt-1 text-sm text-white/50">{pkg.tagline}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-black" style={{ color: pkg.accent }}>
                  {pkg.price}
                </span>
                <span className="mb-1.5 text-sm text-white/45">{pkg.unit}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3 text-sm text-white/70">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-base leading-none" style={{ color: pkg.accent }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <NeonButton
                  href="#contact"
                  variant={pkg.popular ? "solid" : "ghost"}
                  glow={pkg.rgb}
                  className="w-full"
                >
                  Book {pkg.name}
                </NeonButton>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 text-center text-xs text-white/40">
        * Prices indicative. Student IDs get 15% off before 5 PM. Walk-ins welcome.
      </p>
    </section>
  );
}
