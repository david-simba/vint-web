import type { JSX } from "react";
import { Bell } from "lucide-react";

import { downloadData } from "../data/download.data";
import DownloadButton from "./DownloadButton";
import Hummingbird from "./Hummingbird";
import ReleaseInfo from "./ReleaseInfo";
import Reveal from "./Reveal";

/** Teléfono con flecha hacia abajo (instalación). Mismo trazo que los íconos de lucide. */
function PhoneInstallIcon({ size = 16 }: { size?: number }): JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="5" y="2" width="14" height="20" rx="3" />
      <path d="M12 7.5v6" />
      <path d="m9 10.5 3 3 3-3" />
      <path d="M11 18.5h2" />
    </svg>
  );
}

export default function Download(): JSX.Element {
  return (
    <section id="descargar" className="vint-download">
      <Reveal className="vint-container vint-download__inner">
        <div className="vint-download__bird" aria-hidden>
          <Hummingbird sizes="160px" />
        </div>
        <h2 className="vint-download__title">{downloadData.title}</h2>
        <p className="vint-download__text">{downloadData.description}</p>
        <DownloadButton label={downloadData.cta} size="lg" />
        <ReleaseInfo variant="download" />

        {/* Escritorio: una sola fila bajo la versión */}
        <ul className="vint-aclar-row">
          <li className="vint-aclar-row__item">
            <Bell size={14} strokeWidth={2} aria-hidden />
            {downloadData.clarifications[0].title}
          </li>
          <li className="vint-aclar-row__dot" aria-hidden>
            ·
          </li>
          <li className="vint-aclar-row__item">
            <PhoneInstallIcon size={14} />
            {downloadData.desktopInstall}
          </li>
        </ul>

        {/* Móvil: tarjeta */}
        <ul className="vint-aclar">
          {downloadData.clarifications.map((item) => (
            <li key={item.title} className="vint-aclar__row">
              <span className="vint-aclar__icon">
                {item.icon === "bell" ? (
                  <Bell size={16} strokeWidth={2} aria-hidden />
                ) : (
                  <PhoneInstallIcon />
                )}
              </span>
              <div>
                <p className="vint-aclar__title">{item.title}</p>
                <p className="vint-aclar__text">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
