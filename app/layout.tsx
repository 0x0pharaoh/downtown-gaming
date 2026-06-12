import type { Metadata, Viewport } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

// Display = techy gamer face; body = condensed sporty face.
const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Downtown Gaming Cafe — Your Arena. Your Squad. Your Turf.",
  description:
    "Local gaming lounge with RTX PC rigs, PS5 Pro & Xbox stations, a loaded snack bar, and weekly tournaments. Book your slot at Downtown Gaming Cafe.",
  keywords: ["gaming cafe", "esports lounge", "PS5", "PC gaming", "tournaments", "Downtown Gaming"],
  // Logo is gif-only — use the animated glow logo as the site/app icon too.
  icons: {
    icon: "/ogo_glow-2.gif",
    shortcut: "/ogo_glow-2.gif",
    apple: "/ogo_glow-2.gif",
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-charcoal text-white/90 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
