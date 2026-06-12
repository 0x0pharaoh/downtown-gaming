"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { NAV_LINKS } from "@/app/lib/data";
import NeonButton from "./ui/NeonButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <nav
      className={`relative w-full border-b transition-all duration-300 ${
        scrolled
          ? "glass border-white/10 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)]"
          : "border-transparent bg-charcoal/40 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo + wordmark */}
        <a href="#home" className="group flex items-center gap-2.5">
          {/* ASSET: animated glow logo */}
          <Image
            src="/ogo_glow-2.gif"
            alt="Downtown Gaming Cafe logo"
            width={150}
            height={100}
            unoptimized
            className="h-25 w-30 rounded-md object-contain drop-shadow-[0_0_12px_rgba(0,162,255,0.55)]"
          />
        </a>

        {/* Center links (desktop) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative rounded-md px-3 py-2 text-sm font-medium text-white/65 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA (desktop) */}
        <div className="hidden lg:block">
          <NeonButton href="#contact" pulse glow="0, 162, 255">
            Book a Slot
          </NeonButton>
        </div>

        {/* Hamburger (mobile) */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-white/80 lg:hidden"
        >
          <div className="flex flex-col gap-[5px]">
            <span className={`h-0.5 w-5 bg-current transition-all ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-5 bg-current transition-all ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 glass lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 px-3">
                <NeonButton href="#contact" className="w-full" onClick={() => setOpen(false)}>
                  Book a Slot
                </NeonButton>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
