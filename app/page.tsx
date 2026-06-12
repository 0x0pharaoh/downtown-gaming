import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BattlestationSequence from "./components/BattlestationSequence";
import GameGrid from "./components/GameGrid";
import Amenities from "./components/Amenities";
import Menu from "./components/Menu";
import Pricing from "./components/Pricing";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky header keeps the marquee + glass nav pinned through the
          scroll sequence (nav stays on top while the canvas scrubs). */}
      <header className="sticky top-0 z-50">
        <Marquee />
        <Navbar />
      </header>

      <main>
        <Hero />
        <BattlestationSequence />
        <GameGrid />
        <Amenities />
        <Menu />
        <Pricing />
        <Location />
      </main>

      <Footer />
    </>
  );
}
