import type { JSX } from "react";
import { Coffee } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { vintFooterData } from "../data/footer.data";
import VintLogo from "./VintLogo";

// Los enlaces que salen de la landing son <a> a propósito: cargan la otra página limpia.
export default function VintFooter(): JSX.Element {
  return (
    <footer className="vint-footer">
      <div className="vint-container vint-footer__inner">
        <div className="vint-footer__brand">
          <VintLogo />
          <a href={vintFooterData.author.href} className="vint-footer__author">
            {vintFooterData.author.text}
          </a>
        </div>

        <ul className="vint-footer__links">
          {vintFooterData.links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="vint-footer__link"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Versión móvil (<768px): el bloque de arriba se oculta con CSS */}
      <div className="vint-footer-m">
        <VintLogo />
        <p className="vint-footer-m__tagline">
          Tu música, sin límites.
          <br />
          Hecho por{" "}
          <a href={vintFooterData.author.href} className="vint-footer-m__link">
            DS Studio
          </a>
          .
        </p>

        <ul className="vint-footer-m__pills">
          <li>
            <a
              href={vintFooterData.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="vint-footer-m__pill"
            >
              <FaGithub size={16} aria-hidden />
              GitHub
            </a>
          </li>
          <li>
            <a
              href={vintFooterData.links[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="vint-footer-m__pill"
            >
              <Coffee size={16} aria-hidden />
              {vintFooterData.links[1].label}
            </a>
          </li>
        </ul>

        <p className="vint-footer-m__legal">
          © 2026 DS Studio
        </p>
      </div>
    </footer>
  );
}
