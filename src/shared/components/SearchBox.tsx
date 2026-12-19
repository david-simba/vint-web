"use client";

import { Compass, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

/** Lo que se escribe va a la URL de /search al dejar de teclear. */
export function SearchBox({ className = "" }: { className?: string }) {
  const params = useSearchParams();
  const path = usePathname();
  const router = useRouter();
  const query = path === "/search" ? (params.get("q") ?? "") : "";
  const [{ text, seen, dirty }, setState] = useState({ text: query, seen: query, dirty: false });

  // La URL cambió por fuera (atrás, otro buscador): el campo la sigue.
  if (seen !== query) setState({ text: query === text.trim() ? text : query, seen: query, dirty: false });

  useEffect(() => {
    if (!dirty || text.trim() === query) return;
    const timer = setTimeout(() => {
      const next = new URLSearchParams(path === "/search" ? params : undefined);
      if (text.trim()) next.set("q", text.trim());
      else next.delete("q");
      const url = `/search?${next}`;
      if (path === "/search") router.replace(url, { scroll: false });
      else router.push(url);
    }, 600);
    return () => clearTimeout(timer);
  }, [dirty, text, query, path, params, router]);

  return (
    <label className={`flex items-center gap-3 rounded-full bg-raised px-5 focus-within:ring-2 focus-within:ring-ink ${className}`}>
      <Search className="size-5 shrink-0 text-muted" />
      <input
        type="search"
        value={text}
        onChange={(e) => setState({ text: e.target.value, seen: query, dirty: true })}
        maxLength={200}
        placeholder="¿Qué quieres escuchar?"
        aria-label="Buscar"
        className="min-w-0 flex-1 bg-transparent py-3 font-semibold outline-none"
      />
      <Link href="/search" aria-label="Explorar por ánimo" title="Explorar por ánimo" className="shrink-0 border-l border-ink/20 pl-3 text-muted hover:text-ink">
        <Compass className="size-5" />
      </Link>
    </label>
  );
}
