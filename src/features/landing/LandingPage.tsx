import type { JSX } from "react";

import "./vint.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Lyrics from "./components/Lyrics";
import Features from "./components/Features";
import Radio from "./components/Radio";
import Download from "./components/Download";
import VintFooter from "./components/VintFooter";

export function LandingPage(): JSX.Element {
  return (
    <div className="vint-root">
      <Navbar />
      <main>
        <Hero />
        <Lyrics />
        <Features />
        <Radio />
        <Download />
      </main>
      <VintFooter />
    </div>
  );
}
