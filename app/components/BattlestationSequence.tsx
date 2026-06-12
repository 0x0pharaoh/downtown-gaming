"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import NeonButton from "./ui/NeonButton";

/**
 * Apple-style scroll-linked image sequence.
 * A tall wrapper pins a full-screen <canvas>; scroll progress drives the
 * frame index. Frames are preloaded on mount and only redrawn when the
 * index actually changes (via rAF). Story beats fade/slide off the same
 * scroll progress so everything stays tightly in sync.
 *
 * Frames: /public/ps5-controller/ezgif-frame-001.jpg … 060.jpg
 */
const FRAME_COUNT = 60;
const CHARCOAL = "#121212";
const frameSrc = (i: number) =>
   `/ps5-controller/ezgif-frame-${String(60 - i).padStart(3, "0")}.jpg`;

export default function BattlestationSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);

  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ---- draw helpers ----------------------------------------------------
  const draw = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = CHARCOAL;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (!img || !img.complete || img.naturalWidth === 0) return;
    // cover on desktop; contain on phones so the landscape controller shows in
    // full (charcoal letterbox bars blend with the bg) instead of harsh crop.
    const fit = window.innerWidth < 768 ? Math.min : Math.max;
    const scale = fit(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  };

  const sizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
    canvas.width = Math.floor(canvas.clientWidth * dpr);
    canvas.height = Math.floor(canvas.clientHeight * dpr);
  };

  // ---- preload frames --------------------------------------------------
  useEffect(() => {
    let alive = true;
    let count = 0;
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new window.Image();
      img.src = frameSrc(i);
      const done = () => {
        if (!alive) return;
        count += 1;
        setLoaded(count);
      };
      img.onload = done;
      img.onerror = done;
      imgs[i] = img;
    }
    imagesRef.current = imgs;
    return () => {
      alive = false;
    };
  }, []);

  // ---- size canvas + redraw on resize ---------------------------------
  useEffect(() => {
    const onResize = () => {
      sizeCanvas();
      draw(frameRef.current);
    };
    sizeCanvas();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ---- first paint once frame 0 is ready ------------------------------
  useEffect(() => {
    if (ready) return;
    const first = imagesRef.current[0];
    if (first?.complete && first.naturalWidth > 0) {
      sizeCanvas();
      draw(0);
      setReady(true);
    }
  }, [loaded, ready]);

  // ---- scroll -> frame index (redraw only on change) -------------------
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(p * (FRAME_COUNT - 1))));
    if (idx !== frameRef.current) {
      frameRef.current = idx;
      requestAnimationFrame(() => draw(idx));
    }
  });

  const pct = Math.round((loaded / FRAME_COUNT) * 100);

  return (
    // ~360vh tall wrapper gives the pinned canvas room to scrub.
    <section id="build" ref={containerRef} className="relative h-[240vh] bg-charcoal sm:h-[360vh]">
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* top + bottom charcoal fades so the pinned canvas blends with siblings */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-charcoal to-transparent" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal to-transparent" />

        {/* loading state */}
        {!ready && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-charcoal">
            <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-neon-cyan" />
            <p className="font-display text-xs uppercase tracking-[0.3em] text-white/50">
              Booting battlestation… {pct}%
            </p>
          </div>
        )}

        {/* story beats */}
        <Beat
          progress={scrollYProgress}
          range={[0.0, 0.05, 0.18, 0.24]}
          className="left-1/2 top-[18%] -translate-x-1/2 text-center"
        >
          <Eyebrow>Step 01</Eyebrow>
          <Headline>Build Your Battlestation.</Headline>
          <Copy>An empty desk. Scroll, and watch it come alive.</Copy>
        </Beat>

        <Beat
          progress={scrollYProgress}
          range={[0.24, 0.3, 0.42, 0.48]}
          className="left-6 top-1/2 -translate-y-1/2 text-left sm:left-16"
        >
          <Eyebrow>Step 02</Eyebrow>
          <Headline>High-FPS rigs.<br />Zero lag. Pure performance.</Headline>
          <Copy>RTX towers + high-refresh panels drop into place.</Copy>
        </Beat>

        <Beat
          progress={scrollYProgress}
          range={[0.48, 0.54, 0.66, 0.72]}
          className="right-6 top-1/2 -translate-y-1/2 text-right sm:right-16"
        >
          <Eyebrow>Step 03</Eyebrow>
          <Headline>Every setup,<br />tuned for the edge.</Headline>
          <Copy>RGB lighting, mechanical keys, headset — snapped in.</Copy>
        </Beat>

        <Beat
          progress={scrollYProgress}
          range={[0.72, 0.8, 1, 1]}
          className="bottom-[14%] left-1/2 -translate-x-1/2 text-center"
        >
          <Eyebrow>Ready Player One</Eyebrow>
          <Headline>Your seat is waiting.</Headline>
          <div className="mt-5 flex justify-center">
            <NeonButton href="#contact" pulse glow="0, 162, 255" className="px-7 py-3 text-base">
              Book Now
            </NeonButton>
          </div>
        </Beat>

        {/* scrub progress bar */}
        <ProgressBar progress={scrollYProgress} />
      </div>
    </section>
  );
}

/* ---------- presentational helpers ---------- */

function Beat({
  progress,
  range,
  className = "",
  children,
}: {
  progress: MotionValue<number>;
  range: [number, number, number, number];
  className?: string;
  children: React.ReactNode;
}) {
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [40, 0, 0, -40]);
  return (
    <motion.div
      style={{ opacity, y }}
      className={`pointer-events-none absolute z-10 max-w-md px-4 ${className}`}
    >
      <div className="pointer-events-auto">{children}</div>
    </motion.div>
  );
}

function ProgressBar({ progress }: { progress: MotionValue<number> }) {
  const scaleY = useTransform(progress, [0, 1], [0, 1]);
  return (
    <div className="absolute right-4 top-1/2 z-10 hidden h-40 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/10 lg:block">
      <motion.div
        style={{ scaleY }}
        className="h-full w-full origin-top rounded-full bg-gradient-to-b from-neon to-neon-cyan"
      />
    </div>
  );
}

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <span className="mb-2 inline-block rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-neon-cyan backdrop-blur">
    {children}
  </span>
);

const Headline = ({ children }: { children: React.ReactNode }) => (
  <h3 className="font-display text-3xl font-black leading-tight text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)] sm:text-4xl lg:text-5xl">
    {children}
  </h3>
);

const Copy = ({ children }: { children: React.ReactNode }) => (
  <p className="mt-3 text-sm text-white/70 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-base">
    {children}
  </p>
);
