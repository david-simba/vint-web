import type { JSX } from "react";
import Image from "next/image";
import { Headphones } from "lucide-react";

import { heroData } from "../data/hero.data";
import { heroNotes } from "../data/notes.data";
import { vintLinks } from "../data/vint.data";
import DownloadButton from "./DownloadButton";
import ReleaseInfo from "./ReleaseInfo";
import Hummingbird from "./Hummingbird";
import MusicNotes from "./MusicNotes";

export default function Hero(): JSX.Element {
  return (
    <section className="vint-hero">
      <div className="vint-container vint-hero__inner">
        <div className="vint-hero__content">
          <h1 className="vint-hero__title">
            {heroData.title.line1}
            <br />
            <span className="vint-accent">{heroData.title.highlight}</span>
          </h1>
          <p className="vint-hero__description">{heroData.description}</p>
          <div className="vint-hero__actions">
            <DownloadButton label={heroData.cta} />
            <a href={vintLinks.web} className="vint-btn-ghost">
              <Headphones size={20} aria-hidden />
              {heroData.web}
            </a>
          </div>
          <ReleaseInfo variant="hero" />
        </div>

        <div className="vint-hero__visual">
          <div className="vint-hero__phones">
            {heroData.screens.map((screen) => (
              <Image
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                width={340}
                height={713}
                sizes="(min-width: 1024px) 290px, 36vw"
                loading="eager"
                className="vint-hero__phone"
              />
            ))}
          </div>
          <div className="vint-hero__bird" aria-hidden>
            <MusicNotes notes={heroNotes} />
            <Hummingbird sizes="180px" eager />
          </div>
        </div>
      </div>
    </section>
  );
}
