"use client";

import { motion } from "motion/react";

/**
 * Animated PlayStation face buttons (△ ○ ✕ □).
 * Each button pops in on mount, then a looping "press" wave runs across them
 * — scale-down + glow flash, staggered — like someone tapping a combo on a
 * DualSense. Colours follow the classic PS symbol palette.
 */
type Btn = { key: string; color: string; symbol: React.ReactNode };

const BUTTONS: Btn[] = [
  { key: "triangle", color: "79, 224, 192", symbol: <path d="M12 4 21 20 3 20Z" /> },
  { key: "circle", color: "255, 79, 107", symbol: <circle cx="12" cy="12" r="8.5" /> },
  { key: "cross", color: "79, 155, 255", symbol: <path d="M6 6 18 18M18 6 6 18" /> },
  { key: "square", color: "225, 95, 208", symbol: <rect x="5" y="5" width="14" height="14" rx="1.5" /> },
];

export default function PsButtons({
  size = 46,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 ${className}`} aria-hidden>
      {BUTTONS.map((b, i) => (
        <motion.div
          key={b.key}
          initial={{ scale: 0, opacity: 0, y: 12 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.09, type: "spring", stiffness: 320, damping: 16 }}
          style={{ width: size, height: size }}
        >
          {/* press loop: scale dip + glow flash, offset per button */}
          <motion.div
            animate={{
              scale: [1, 0.82, 1],
              boxShadow: [
                `0 0 10px rgba(${b.color}, 0.25), inset 0 0 0 1px rgba(${b.color}, 0.4)`,
                `0 0 26px rgba(${b.color}, 0.9), inset 0 0 0 1px rgba(${b.color}, 0.95)`,
                `0 0 10px rgba(${b.color}, 0.25), inset 0 0 0 1px rgba(${b.color}, 0.4)`,
              ],
            }}
            transition={{
              duration: 0.55,
              repeat: Infinity,
              repeatDelay: 2.6,
              delay: 1 + i * 0.5,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.12 }}
            className="flex h-full w-full items-center justify-center rounded-full bg-black/50 backdrop-blur"
            style={{ color: `rgb(${b.color})` }}
          >
            <svg
              width={size * 0.5}
              height={size * 0.5}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {b.symbol}
            </svg>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
