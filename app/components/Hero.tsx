"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, type Variants } from "motion/react";
import NeonButton from "./ui/NeonButton";
import PsButtons from "./ui/PsButtons";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Cursor-follow glow blob (subtle, hero-only).
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);
  const bx = useSpring(mx, { stiffness: 90, damping: 18 });
  const by = useSpring(my, { stiffness: 90, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left - 250);
    my.set(e.clientY - rect.top - 250);
  };

  return (
    <section
      id="home"
      ref={ref}
      onMouseMove={onMove}
      className="scanlines relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal pt-10"
    >
      {/* ASSET: optional hero backdrop photo (very faint) */}
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-cover bg-center opacity-[0.12] sm:block"
        style={{ backgroundImage: "url(/hero-section.jpg)" }}
      />
      {/* animated pixel grid */}
      <div aria-hidden className="grid-bg absolute inset-0 opacity-70" />
      {/* charcoal vignette so edges stay dark */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at center, transparent 35%, #121212 85%)" }}
      />

      {/* floating ambient neon blobs */}
      <div aria-hidden className="animate-float-slow absolute -left-10 top-1/4 h-44 w-44 rounded-full bg-[#39ff14]/10 blur-[55px] sm:h-64 sm:w-64 sm:blur-[90px]" />
      <div aria-hidden className="animate-float-slow absolute -right-10 bottom-1/4 h-48 w-48 rounded-full bg-[#22d3ee]/10 blur-[60px] sm:h-72 sm:w-72 sm:blur-[100px]" style={{ animationDelay: "-3s" }} />

      {/* cursor-follow glow */}
      <motion.div
        aria-hidden
        style={{ x: bx, y: by }}
        className="pointer-events-none absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(57,255,20,0.10),transparent_60%)]"
      />

      {/* content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-[3] mx-auto max-w-5xl px-4 text-center"
      >
        <motion.span
          variants={rise}
          className="mb-5 inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.25em] text-white/70 backdrop-blur"
        >
          ● Open Now · 10 AM – 2 AM
        </motion.span>

        <motion.h1 variants={rise} className="font-display font-black leading-[0.95]">
          <span
            data-text="DOWNTOWN"
            className="block text-5xl text-white sm:text-7xl lg:text-8xl"
          >
            DOWNTOWN
          </span>
          <span
            data-text="GAMING CAFE"
            className=" block bg-gradient-to-r from-[#39ff14] via-[#22d3ee] to-[#a855f7] bg-clip-text text-4xl text-transparent sm:text-6xl lg:text-7xl"
          >
            GAMING CAFE
          </span>
        </motion.h1>

        <motion.p
          variants={rise}
          className="mx-auto mt-6 max-w-xl text-base text-white/60 sm:text-lg"
        >
          Your Arena. Your Squad. Your Turf. — RTX rigs, PS5 Pro pods, ice-cold
          energy drinks and tournaments every weekend.
        </motion.p>

        <motion.div variants={rise} className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <NeonButton href="#contact" pulse glow="0, 162, 255" className="px-7 py-3 text-base">
            Book Now
          </NeonButton>
          <NeonButton href="#games" variant="ghost" glow="0, 162, 255" className="px-7 py-3 text-base">
            View Games ↓
          </NeonButton>
        </motion.div>

        {/* PS5 face-button motif */}
        <motion.div variants={rise} className="mt-8 flex flex-col items-center gap-2">
          <PsButtons />
          <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-white/40">
            Press to Play
          </span>
        </motion.div>

        {/* live stat strip */}
        <motion.div
          variants={rise}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-center"
        >
          {[
            ["40+", "Stations"],
            ["1 Gbps", "Fibre"],
            ["30+", "Games"],
            ["240Hz", "Displays"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="font-display text-xl font-bold text-white sm:text-2xl">{n}</div>
              <div className="text-[11px] uppercase tracking-widest text-white/45">{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      {/* <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 left-1/2 z-[3] -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-9 w-5 items-start justify-center rounded-full border border-white/25 p-1"
        >
          <span className="h-2 w-0.5 rounded-full bg-neon-cyan" />
        </motion.div>
      </motion.div> */}
    </section>
  );
}
