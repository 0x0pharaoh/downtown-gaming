"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { NAV_LINKS } from "@/app/lib/data";
import { Reveal } from "./ui/Reveal";
import NeonButton from "./ui/NeonButton";
import Socials from "./ui/Socials";

export default function Footer() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI-only — no backend. Wire to an action/route handler when ready.
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const field =
    "w-full rounded-xl border border-white/10 bg-charcoal-2 px-4 py-3 text-sm text-white placeholder-white/35 outline-none transition-colors focus:border-neon/50 focus:ring-1 focus:ring-neon/40";

  return (
    <footer id="contact" className="relative mt-10 border-t border-white/10 bg-[#0e0e0e]">
      {/* gradient top hairline */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon/70 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* contact form */}
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Say gg</span>
            <h2 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
              Lock In Your <span className="text-neon">Slot</span>
            </h2>
            <p className="mt-3 max-w-md text-white/55">
              Drop your details for bookings, party packages or tournament entries.
              We&apos;ll hit you back within the hour.
            </p>

            <form onSubmit={onSubmit} className="mt-7 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                />
                <input
                  required
                  type="email"
                  placeholder="Email address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="What are we setting up? (date, squad size, game…)"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
              />

              <div className="flex flex-wrap items-center gap-4">
                <NeonButton type="submit" className="px-7 py-3 text-base">
                  Send Message
                </NeonButton>
                <AnimatePresence>
                  {sent && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium text-neon"
                    >
                      ✓ Booked! We&apos;ll be in touch.
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>

          {/* brand + links */}
          <Reveal delay={0.1} className="lg:pl-10">
            <div className="flex items-center gap-3">
              {/* ASSET: animated glow logo */}
              <div className="font-display font-bold leading-tight text-white">
                DOWNTOWN
                <span className="block text-[11px] tracking-[0.3em] text-neon-cyan/80">GAMING CAFE</span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-white/55">
              Your arena, your squad, your turf. The city&apos;s home base for
              ranked grinds, LAN nights and clutch comebacks.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-2">
              {NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="text-sm text-white/55 transition-colors hover:text-neon">
                  → {l.label}
                </a>
              ))}
            </div>

            <div className="mt-8">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/40">Follow the squad</p>
              <Socials />
            </div>
          </Reveal>
        </div>

        {/* bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Downtown Gaming Cafe. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built for gamers, by gamers <span className="text-neon">●</span> GG WP
          </p>
        </div>
      </div>
    </footer>
  );
}
