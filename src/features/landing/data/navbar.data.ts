import { vintLinks } from "./vint.data";

export const navbarData = {
  logo: {
    text: "vint",
    ariaLabel: "Vint, ir al inicio",
  },
  by: {
    text: "by DS Studio",
    href: vintLinks.studio,
  },
  links: [
    { label: "Funciones", href: "#funciones" },
    { label: "Vint Radio", href: "#radio" },
    { label: "Escuchar en la web", href: vintLinks.web },
    { label: "GitHub", href: vintLinks.github, external: true },
  ],
  cta: {
    label: "Descargar",
    href: vintLinks.apk,
  },
};
