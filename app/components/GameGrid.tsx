"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { GAMES, type Game } from "@/app/lib/data";
import { Reveal } from "./ui/Reveal";
import NeonButton from "./ui/NeonButton";
import type { CSSVars } from "@/app/lib/css";

export default function GameGrid() {
  const [active, setActive] = useState<Game | null>(null);

  // lock body scroll while modal open
  useEffect(() => {
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section id="games" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Reveal className="mb-12 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon-cyan">
          Featured
        </span>
        <h2 className="mt-3 font-display text-4xl font-black text-white sm:text-5xl">
          Pick Your <span className="text-neon">Battle</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/55">
          Every title on max settings. Tap a card for the lowdown, then lock in a
          station.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game, i) => (
          <Reveal key={game.id} delay={i * 0.06}>
            <GameCard game={game} onOpen={() => setActive(game)} />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && <GameModal game={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------- card with 3D tilt ------------------------- */

function GameCard({ game, onOpen }: { game: Game; onOpen: () => void }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sx = useSpring(rx, { stiffness: 170, damping: 14 });
  const sy = useSpring(ry, { stiffness: 170, damping: 14 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 16);
    rx.set(-py * 16);
  };
  const reset = () => {
    rx.set(0);
    ry.set(0);
  };

  // Only animated GIFs need `unoptimized`; static posters get resized/served
  // as modern formats by next/image (big mobile weight + sharpness win).
  const isGif = !!game.image && /\.gif$/i.test(game.image);

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{
        rotateX: sx,
        rotateY: sy,
        transformPerspective: 1000,
      }}
      whileHover={{ scale: 1.03, boxShadow: `0 18px 50px -12px rgba(${game.rgb}, 0.55)` }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-surface text-left [transform-style:preserve-3d]"
    >
      {/* poster — wider crop on phones so landscape gifs aren't over-zoomed */}
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[4/5]">
        {game.image ? (
          <Image
            src={game.image}
            alt={game.title}
            fill
            unoptimized={isGif}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          // ASSET: no poster supplied -> themed placeholder
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ background: game.gradient }}
          >
            <span className="font-display text-6xl font-black text-white/80">
              {game.title.slice(0, 2).toUpperCase()}
            </span>
          </div>
        )}

        {/* accent gradient wash + glow ring on hover */}
        {/* <div
          aria-hidden
          className="absolute inset-0 opacity-60 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-90"
          style={{ background: game.gradient }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" /> */}
        {/* <div
          aria-hidden
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: `inset 0 0 0 1px rgba(${game.rgb}, 0.7), inset 0 0 40px rgba(${game.rgb}, 0.25)` }}
        /> */}
      </div>

      {/* meta */}
      <div className="relative z-[1] p-5">
        <span
          className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest"
          style={{ color: game.accent, background: `rgba(${game.rgb}, 0.12)`, border: `1px solid rgba(${game.rgb},0.4)` }}
        >
          {game.genre}
        </span>
        <h3 className="mt-2 font-display text-2xl font-black text-white">{game.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/55">{game.blurb}</p>
        <span
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ color: game.accent }}
        >
          View details →
        </span>
      </div>
    </motion.button>
  );
}

/* ------------------------------ modal ------------------------------ */

function GameModal({ game, onClose }: { game: Game; onClose: () => void }) {
  const isGif = !!game.image && /\.gif$/i.test(game.image);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.92, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.92, y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        style={{ "--glow": game.rgb } as CSSVars}
        className="neon-border relative max-h-[90vh] w-full max-w-3xl overflow-y-auto overflow-x-hidden rounded-2xl bg-surface md:grid md:grid-cols-2"
      >
        {/* poster side */}
        <div className="relative aspect-[16/10] md:aspect-auto md:h-full">
          {game.image ? (
            <Image src={game.image} alt={game.title} fill unoptimized={isGif} sizes="(max-width:768px) 100vw, 384px" className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center" style={{ background: game.gradient }}>
              <span className="font-display text-7xl font-black text-white/80">
                {game.title.slice(0, 2).toUpperCase()}
              </span>
            </div>
          )}
          <div aria-hidden className="absolute inset-0 mix-blend-overlay" style={{ background: game.gradient }} />
        </div>

        {/* info side */}
        <div className="p-6 sm:p-8">
          <span
            className="inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest"
            style={{ color: game.accent, background: `rgba(${game.rgb},0.12)`, border: `1px solid rgba(${game.rgb},0.4)` }}
          >
            {game.genre}
          </span>
          <h3 className="mt-3 font-display text-3xl font-black text-white">{game.title}</h3>
          <p className="mt-3 text-white/65">{game.blurb}</p>

          <ul className="mt-5 space-y-2 text-sm text-white/70">
            {["Available on PC + Console pods", "Singleplayer & 1v1 / squad modes", "Pre-installed, latest patch", "Pro peripherals included"].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-base" style={{ color: game.accent }}>▹</span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <NeonButton href="#contact" glow={game.rgb} onClick={onClose}>
              Book this station
            </NeonButton>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>

        {/* close X */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white/80 backdrop-blur transition-colors hover:bg-black/70"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}
