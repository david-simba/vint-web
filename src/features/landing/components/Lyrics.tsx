import type { JSX } from "react";
import Image from "next/image";

import { lyricsData } from "../data/lyrics.data";

export default function Lyrics(): JSX.Element {
  return (
    <section className="vint-lyrics">
      <div className="vint-container vint-split">
        <div>
          <h2 className="vint-lyrics__phrase">
            {lyricsData.words.map((word, index) => (
              <span
                key={index}
                className={`vint-word${word.accent ? " vint-word--accent" : ""}`}
                style={{ animationDelay: `${(index * 0.4).toFixed(1)}s` }}
              >
                {word.text}
              </span>
            ))}
          </h2>
          <p className="vint-lead">{lyricsData.text}</p>
        </div>

        <Image src="/vint/celular-letra.webp" alt={lyricsData.phoneAlt} width={340} height={713} sizes="300px" className="vint-phone" />
      </div>
    </section>
  );
}
