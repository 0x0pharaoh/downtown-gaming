"use client";

import { motion } from "motion/react";

type Social = { name: string; href: string; path: React.ReactNode };

const SOCIALS: Social[] = [
  {
    name: "Instagram",
    href: "#",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="3.5" />
        <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
      </>
    ),
  },
  {
    name: "Discord",
    href: "#",
    path: (
      <>
        <path d="M8 12.5a1 1 0 1 0 0-.001M16 12.5a1 1 0 1 0 0-.001" />
        <path d="M7 7.5C8.5 7 9.5 7 12 7s3.5 0 5 .5c1.5 2 2 4.5 2 7.5-1.2 1-2.5 1.6-4 2l-.8-1.5M7 7.5C5.5 9.5 5 12 5 15c1.2 1 2.5 1.6 4 2l.8-1.5" />
      </>
    ),
  },
  {
    name: "X",
    href: "#",
    path: <path d="M4 4l16 16M20 4 4 20" />,
  },
  {
    name: "YouTube",
    href: "#",
    path: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="3.5" />
        <path d="m11 9.5 4 2.5-4 2.5v-5Z" fill="currentColor" stroke="none" />
      </>
    ),
  },
];

export default function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {SOCIALS.map((s) => (
        <motion.a
          key={s.name}
          href={s.href}
          aria-label={s.name}
          whileHover={{ y: -4, color: "#39ff14" }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 hover:border-neon/40"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            {s.path}
          </svg>
        </motion.a>
      ))}
    </div>
  );
}
