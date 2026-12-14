import type { JSX } from "react";
import Image from "next/image";

import { featuresData } from "../data/features.data";

export default function Features(): JSX.Element {
  const { title, phoneAlt, highlights, more } = featuresData;

  return (
    <section id="funciones" className="vint-features">
      <div className="vint-container">
        <div className="vint-split vint-split--phone-first">
          <Image src="/vint/celular-buscar.webp" alt={phoneAlt} width={340} height={713} sizes="300px" className="vint-phone" />

          <div>
            <h2 className="vint-section-title">{title}</h2>
            <ul className="vint-highlights">
              {highlights.map(({ icon: Icon, ...item }) => (
                <li key={item.title} className="vint-highlight">
                  <span className="vint-highlight__icon">
                    <Icon size={22} aria-hidden />
                  </span>
                  <div>
                    <h3 className="vint-highlight__title">
                      {item.title}
                      {item.badge && <span className="vint-badge">{item.badge}</span>}
                    </h3>
                    <p className="vint-highlight__text">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="vint-more">
          {more.map(({ icon: Icon, ...item }) => (
            <li key={item.title} className="vint-more__item">
              <Icon size={20} aria-hidden />
              <div>
                <h3 className="vint-more__title">{item.title}</h3>
                <p className="vint-more__text">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
