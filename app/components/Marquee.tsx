"use client";

import { MARQUEE_ITEMS } from "@/app/lib/data";

/**
 * Sticky top strip — continuous horizontal scroll, pauses on hover.
 * Items are duplicated so the -50% keyframe loops seamlessly.
 */
export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-pause relative w-full overflow-hidden border-b border-white/10 bg-gradient-to-r from-[#161616] via-[#232323] to-[#161616]">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#161616] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#161616] to-transparent" />

      <div className="animate-marquee flex w-max items-center py-1.5">
        {items.map((text, i) => (
          <span key={i} className="flex items-center whitespace-nowrap">
            <span className="px-6 text-[11px] font-medium tracking-wide text-white/70 sm:text-xs">
              {text}
            </span>
            <span aria-hidden className="text-[10px] text-neon-cyan/70">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
