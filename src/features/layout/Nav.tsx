"use client";

import { Home, Library, Radio, Search, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { jam, useJam } from "@/shared/store/jam";

const links = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/search", label: "Buscar", icon: Search },
  { href: "/library", label: "Biblioteca", icon: Library },
  { href: "/profile", label: "Perfil", icon: User },
];

export function Nav() {
  const path = usePathname();
  const live = useJam((s) => s.id !== null);
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 justify-around bg-page/95 backdrop-blur lg:hidden">
      {links.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-1 px-3 text-xs font-bold ${active ? "text-accent" : "text-muted"}`}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={() => jam.setOpen(true)}
        className={`flex flex-col items-center justify-center gap-1 px-3 text-xs font-bold ${live ? "text-accent" : "text-muted"}`}
      >
        <Radio className="size-5" />
        Juntos
      </button>
    </nav>
  );
}
