"use client";

import { Reveal } from "./ui/Reveal";
import NeonButton from "./ui/NeonButton";
import Socials from "./ui/Socials";

const INFO = [
  { label: "Address", value: "2nd Floor, Downtown Plaza, MG Road, City Center — 400001" },
  { label: "Phone", value: "+91 98765 43210" },
  { label: "Email", value: "play@downtowngaming.cafe" },
  { label: "Hours", value: "Mon–Sun · 10:00 AM – 2:00 AM" },
];

export default function Location() {
  return (
    <section id="location" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">Find Us</span>
        <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
          Pull Up to the <span className="text-neon">Cafe</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* map */}
        <Reveal className="overflow-hidden rounded-2xl border border-white/10">
          <div className="relative aspect-[4/3] w-full bg-surface">
            {/* PLACEHOLDER: replace src with the cafe's real Google Maps embed */}
            <iframe
              title="Downtown Gaming Cafe location"
              src="https://maps.google.com/maps?q=downtown&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full grayscale-[0.4] invert-[0.92] hue-rotate-180"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

        {/* details */}
        <Reveal delay={0.1} className="flex flex-col justify-center">
          <div className="rounded-2xl border border-white/10 bg-surface p-7">
            <dl className="space-y-5">
              {INFO.map((row) => (
                <div key={row.label} className="border-b border-white/5 pb-4 last:border-0 last:pb-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.25em] text-neon-cyan/80">
                    {row.label}
                  </dt>
                  <dd className="mt-1 text-white/80">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <NeonButton
                href="https://www.google.com/maps/dir/?api=1&destination=downtown"
                glow="34, 211, 238"
              >
                Get Directions ↗
              </NeonButton>
              <Socials />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
