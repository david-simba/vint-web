import type { JSX } from "react";

import { navbarData } from "../data/navbar.data";

export default function VintLogo(): JSX.Element {
  return (
    <span className="vint-logo">
      {navbarData.logo.text}
      <span className="vint-logo__dot">.</span>
    </span>
  );
}
