import type { JSX } from "react";

import { releaseData } from "../data/release.data";

interface ReleaseInfoProps {
  /** "hero": línea combinada con "Gratis" y Android. "download": "vX · APK · tamaño". */
  variant: "hero" | "download";
}

export default function ReleaseInfo({ variant }: ReleaseInfoProps): JSX.Element {
  const { version, size, minAndroid, virusTotalUrl, virusTotalResult } = releaseData;

  const line =
    variant === "hero"
      ? `Gratis · v${version} · ${size} · ${minAndroid}`
      : `v${version} · APK · ${size}`;
  // En móvil el hero muestra una versión más corta de la línea y del sello.
  const mobileLine =
    variant === "hero" ? `Gratis · v${version} · ${size}` : `v${version} · ${size}`;

  return (
    <div className={`vint-release vint-release--${variant}`}>
      <p className="vint-release__meta">
        <span className="vint-desktop-only">{line}</span>
        <span className="vint-mobile-only">{mobileLine}</span>
      </p>

      <a
        href={virusTotalUrl}
        target="_blank"
        rel="noopener"
        className="vint-release__seal"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M12 3 4 6v5.5c0 4.6 3.2 8.4 8 9.5 4.8-1.1 8-4.9 8-9.5V6l-8-3Z" />
          <path d="m8.8 12 2.4 2.4 4-4.4" />
        </svg>
        <span className="vint-desktop-only">
          Analizado en VirusTotal: {virusTotalResult} detecciones
        </span>
        <span className="vint-mobile-only">VirusTotal: {virusTotalResult}</span>
      </a>
    </div>
  );
}
