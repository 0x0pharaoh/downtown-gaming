// Central content + theme tokens for Downtown Gaming Cafe.
// Per-game neon accents live here so sections/cards stay data-driven.
// Each game exposes hex accents + an "rgb" string used for dynamic glow
// via inline CSS vars (`--glow`), keeping the charcoal base untouched.

export type Game = {
  id: string;
  title: string;
  genre: string;
  blurb: string;
  /** primary neon accent (hex) */
  accent: string;
  /** secondary neon accent (hex) */
  accent2: string;
  /** primary accent as "r, g, b" for rgba() glow */
  rgb: string;
  /** CSS gradient string for the card overlay */
  gradient: string;
  /** poster in /public, or null -> labeled placeholder */
  image: string | null;
};

export const GAMES: Game[] = [
  {
    id: "gta-v",
    title: "GTA V",
    genre: "Open World",
    blurb: "Run Los Santos with the crew. Heists, hot laps, total chaos.",
    accent: "#39FF14",
    accent2: "#FF7A00",
    rgb: "57, 255, 20",
    gradient: "linear-gradient(135deg, rgba(57,255,20,0.30), rgba(255,122,0,0.30))",
    image: "/GTA-5.gif",
  },
  {
    id: "cod",
    title: "Call of Duty",
    genre: "Tactical FPS",
    blurb: "Lock in, breach, clutch the round. Military-grade adrenaline.",
    accent: "#9AA24A",
    accent2: "#FF4D2E",
    rgb: "154, 162, 74",
    gradient: "linear-gradient(135deg, rgba(154,162,74,0.30), rgba(255,77,46,0.32))",
    image: null, // ASSET: drop COD poster at /public/cod.* and set here
  },
  {
    id: "fifa",
    title: "EA FC / FIFA",
    genre: "Football",
    blurb: "Pitch-perfect rivalries. 1v1 you, your bench, your bragging rights.",
    accent: "#00C853",
    accent2: "#00B0FF",
    rgb: "0, 200, 83",
    gradient: "linear-gradient(135deg, rgba(0,200,83,0.30), rgba(0,176,255,0.30))",
    image: null, // ASSET: drop FIFA poster at /public/fifa.* and set here
  },
  {
    id: "cricket",
    title: "Cricket 26",
    genre: "Sports Sim",
    blurb: "Emerald pitch, golden overs. Defend the crease, chase the win.",
    accent: "#00E08F",
    accent2: "#FFC23C",
    rgb: "0, 224, 143",
    gradient: "linear-gradient(135deg, rgba(0,224,143,0.30), rgba(255,194,60,0.30))",
    image: "/cricket26.avif",
  },
  {
    id: "wwe-2k",
    title: "WWE 2K26",
    genre: "Fighting",
    blurb: "Step in the ring. Finishers, ladders, championship gold.",
    accent: "#FFD24A",
    accent2: "#E50914",
    rgb: "255, 210, 74",
    gradient: "linear-gradient(135deg, rgba(229,9,20,0.32), rgba(255,210,74,0.30))",
    image: "/wwe2k26.gif",
  },
  {
    id: "more",
    title: "+ 30 More",
    genre: "Full Library",
    blurb: "God of War, Tekken, Valorant, F1, Mortal Kombat & the whole shelf.",
    accent: "#22D3EE",
    accent2: "#A855F7",
    rgb: "34, 211, 238",
    gradient: "linear-gradient(135deg, rgba(34,211,238,0.28), rgba(168,85,247,0.30))",
    image: "/god-of-war.gif",
  },
];

export type Amenity = {
  icon: string; // key resolved to an SVG in <Amenities />
  title: string;
  desc: string;
};

export const AMENITIES: Amenity[] = [
  { icon: "wifi", title: "1 Gbps Wi-Fi", desc: "Fibre lines, sub-10ms ping, zero lag on every station." },
  { icon: "snow", title: "AC Lounge", desc: "Climate-controlled comfort for those 6-hour ranked grinds." },
  { icon: "console", title: "PS5 · Xbox · PC", desc: "RTX 40-series rigs, dual PS5 Pro & Series X stations." },
  { icon: "snack", title: "Snack Bar", desc: "Loaded nachos, wings & cold brews delivered to your seat." },
  { icon: "stream", title: "Streaming Booth", desc: "Green screen, mic & cam — go live straight from the cafe." },
  { icon: "chair", title: "Pro Gaming Chairs", desc: "Ergo bucket seats so your spine survives the lobby." },
];

export type MenuItem = {
  name: string;
  price: string;
  desc: string;
  category: MenuCategory;
  tag?: "Hot" | "Popular" | "New";
};

export type MenuCategory = "Snacks" | "Beverages" | "Combos" | "Energy";

export const MENU_CATEGORIES: MenuCategory[] = ["Snacks", "Beverages", "Combos", "Energy"];

export const MENU: MenuItem[] = [
  // Snacks
  { name: "Loaded Nachos", price: "₹180", desc: "Cheese, jalapeño, salsa.", category: "Snacks", tag: "Popular" },
  { name: "Peri-Peri Fries", price: "₹120", desc: "Crispy, dusted, dangerous.", category: "Snacks" },
  { name: "Chicken Wings (6)", price: "₹220", desc: "Buffalo or honey-chilli.", category: "Snacks", tag: "Hot" },
  { name: "Veg Spring Rolls", price: "₹140", desc: "Hand-rolled, golden, hot.", category: "Snacks" },
  // Beverages
  { name: "Cold Brew", price: "₹150", desc: "18-hour steeped, smooth.", category: "Beverages" },
  { name: "Boba Milk Tea", price: "₹170", desc: "Brown sugar pearls.", category: "Beverages", tag: "New" },
  { name: "Lemon Iced Tea", price: "₹110", desc: "Refill on the house.", category: "Beverages" },
  { name: "Hot Chocolate", price: "₹130", desc: "Belgian cocoa, marshmallows.", category: "Beverages" },
  // Combos
  { name: "Solo Queue Combo", price: "₹299", desc: "Burger + fries + soda.", category: "Combos", tag: "Popular" },
  { name: "Duo Combo", price: "₹549", desc: "2 wraps, 2 fries, 2 drinks.", category: "Combos" },
  { name: "Squad Feast", price: "₹999", desc: "Pizza, wings, nachos, 4 drinks.", category: "Combos", tag: "Hot" },
  // Energy
  { name: "Red Bull", price: "₹130", desc: "Gives you the clutch.", category: "Energy" },
  { name: "Monster Ultra", price: "₹160", desc: "Zero sugar, full send.", category: "Energy", tag: "Popular" },
  { name: "Sting Blue", price: "₹40", desc: "Budget rocket fuel.", category: "Energy" },
];

export type Pkg = {
  name: string;
  price: string;
  unit: string;
  tagline: string;
  features: string[];
  popular?: boolean;
  /** "r, g, b" accent for glow/badge */
  rgb: string;
  accent: string;
};

export const PACKAGES: Pkg[] = [
  {
    name: "PC Station",
    price: "₹120",
    unit: "/ hour",
    tagline: "RTX 4070 · 240Hz · mechanical",
    accent: "#22D3EE",
    rgb: "34, 211, 238",
    features: ["240Hz 27\" monitor", "RTX 4070 rig", "Mechanical + tournament mouse", "Discord-ready headset"],
  },
  {
    name: "Console Pod",
    price: "₹100",
    unit: "/ hour",
    tagline: "PS5 Pro · Series X · 4K OLED",
    accent: "#39FF14",
    rgb: "57, 255, 20",
    popular: true,
    features: ["PS5 Pro / Xbox Series X", "55\" 4K 120Hz OLED", "2 DualSense controllers", "Couch co-op seating"],
  },
  {
    name: "Squad Room",
    price: "₹600",
    unit: "/ hour",
    tagline: "Private 5-seat battle den",
    accent: "#A855F7",
    rgb: "168, 85, 247",
    features: ["5 linked stations", "Private AC room", "LAN tournament setup", "Free snack platter"],
  },
];

export const MARQUEE_ITEMS: string[] = [
  "🎮 New PS5 Pro stations just added",
  "🔥 Free Fire tournament — Saturday 6 PM",
  "☕ 20% off weekday mornings (10 AM – 1 PM)",
  "🏆 Valorant 5v5 LAN cup — register now",
  "🍕 Squad Feast combo back on the menu",
  "⚡ Happy hours: ₹80/hr PC slots after midnight",
];

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Games", href: "#games" },
  { label: "Menu", href: "#menu" },
  { label: "Amenities", href: "#amenities" },
  { label: "Pricing", href: "#pricing" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];
