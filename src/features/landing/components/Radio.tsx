import type { JSX } from "react";

import { radioData } from "../data/radio.data";
import { radioNotes } from "../data/notes.data";
import Hummingbird from "./Hummingbird";
import MusicNotes from "./MusicNotes";
import Reveal from "./Reveal";

export default function Radio(): JSX.Element {
  return (
    <section id="radio" className="vint-radio">
      <div className="vint-container">
        <Reveal className="vint-radio__box">
          <div className="vint-radio__content">
            <span className="vint-pill">
              <span className="vint-pill__dot" aria-hidden />
              {radioData.pill}
            </span>

            <h2 className="vint-radio__title">
              {radioData.title.line1}
              <br />
              {radioData.title.line2}
            </h2>

            <p className="vint-radio__text">{radioData.description}</p>
          </div>

          <div className="vint-radio__visual">
            <div className="vint-radio__bird">
              <div className="vint-radio__glow" aria-hidden />
              <MusicNotes notes={radioNotes} />
              <Hummingbird sizes="(min-width: 1024px) 280px, 50vw" />
            </div>

            <p className="vint-radio__bubble">{radioData.quote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
