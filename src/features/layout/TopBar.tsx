"use client";

import { Home, User } from "lucide-react";
import Link from "next/link";
import { JamButton } from "@/features/jam/JamButton";
import { useLibrary } from "@/shared/store/library";
import { ByStudio } from "@/shared/components/ByStudio";
import { SearchBox } from "@/shared/components/SearchBox";

export function TopBar() {
  const name = useLibrary((s) => s.name);
  return (
    <header className="fixed inset-x-0 top-0 z-30 hidden h-16 grid-cols-[1fr_minmax(0,34rem)_1fr] items-center gap-4 bg-page px-6 lg:grid">
      <div className="flex items-baseline gap-2 justify-self-start">
        <Link href="/" className="text-3xl font-extrabold tracking-tighter">
          vint<span className="text-sun">.</span>
        </Link>
        <ByStudio />
      </div>
      <div className="flex items-center gap-2">
        <Link href="/" aria-label="Inicio" title="Inicio" className="grid size-12 shrink-0 place-items-center rounded-full bg-raised hover:scale-105">
          <Home className="size-5" />
        </Link>
        <SearchBox className="min-w-0 flex-1" />
      </div>
      <div className="flex items-center gap-3 justify-self-end">
        <JamButton />
        <Link
          href="/profile"
          aria-label="Perfil"
          title="Perfil"
          className="grid size-10 place-items-center rounded-full bg-linear-to-br from-accent to-sun font-extrabold text-page hover:scale-105"
        >
          {name ? name[0].toUpperCase() : <User className="size-5" />}
        </Link>
      </div>
    </header>
  );
}
