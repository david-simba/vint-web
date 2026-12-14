import type { JSX } from "react";

import { navbarData } from "../data/navbar.data";
import VintLogo from "./VintLogo";

// Los enlaces que salen de la landing son <a> a propósito: cargan la otra página limpia.
export default function Navbar(): JSX.Element {
  return (
    <header className="vint-navbar">
      <div className="vint-container vint-navbar__inner">
        <div className="vint-navbar__brand">
          <a
            href="#"
            className="vint-navbar__logo"
            aria-label={navbarData.logo.ariaLabel}
          >
            <VintLogo />
          </a>

          <a href={navbarData.by.href} className="vint-navbar__by">
            {navbarData.by.text}
          </a>
        </div>

        <nav className="vint-navbar__nav" aria-label="Principal">
          <ul className="vint-navbar__links">
            {navbarData.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="vint-navbar__link"
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={navbarData.cta.href}
            className="vint-navbar__cta"
          >
            {navbarData.cta.label}
          </a>
        </nav>
      </div>
    </header>
  );
}
