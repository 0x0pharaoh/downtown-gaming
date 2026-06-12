"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import type { CSSVars } from "@/app/lib/css";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  /** submit lets the button trigger an enclosing <form> */
  type?: "button" | "submit";
  variant?: "solid" | "ghost";
  /** accent as "r, g, b" */
  glow?: string;
  pulse?: boolean;
  className?: string;
  "aria-label"?: string;
};

/**
 * Neon CTA used across the site. Glow colour is data-driven so the same
 * button adapts to each section's accent. Hover expands the glow + scales.
 */
export default function NeonButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "solid",
  glow = "0, 162, 255",
  pulse = false,
  className = "",
  ...rest
}: Props) {
  const isSolid = variant === "solid";

  const base =
    "relative inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold tracking-wide transition-colors select-none";

  const style: CSSVars = {
    ...(isSolid
      ? {
          background: `linear-gradient(135deg, rgb(${glow}), rgba(${glow}, 0.7))`,
          color: "#0b0b0b",
        }
      : {
          border: `1px solid rgba(${glow}, 0.5)`,
          color: "#fff",
        }),
    "--glow": glow,
  };

  const motionProps = {
    style,
    onClick,
    className: `${base} ${pulse ? "animate-pulse-glow" : ""} ${className}`,
    whileHover: {
      scale: 1.05,
      boxShadow: `0 0 30px rgba(${glow}, ${isSolid ? 0.75 : 0.5})`,
      backgroundColor: isSolid ? undefined : `rgba(${glow}, 0.12)`,
    },
    whileTap: { scale: 0.96 },
    transition: { type: "spring" as const, stiffness: 380, damping: 22 },
  };

  if (href) {
    return (
      <motion.a href={href} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button type={type} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}
