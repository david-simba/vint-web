"use client";

import { ChevronRight, Download, Pencil, Trash2, Upload, type LucideIcon, User } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { ByStudio } from "@/shared/components/ByStudio";
import { SupportCreator } from "@/shared/components/SupportCreator";
import { Title } from "@/shared/components/ui/Heading";
import { Loading } from "@/shared/components/ui/Loading";
import { exportLibrary, importLibrary } from "@/shared/store/backup";
import { library, useLibrary } from "@/shared/store/library";
import { player } from "@/shared/store/player";

export function ProfilePage() {
  const lib = useLibrary();
  const file = useRef<HTMLInputElement>(null);

  if (!lib.hydrated) return <Loading />;

  const restore = async (input: HTMLInputElement) => {
    const chosen = input.files?.[0];
    if (!chosen) return;
    try {
      importLibrary(await chosen.text());
      player.notify("Biblioteca restaurada");
    } catch {
      player.notify("Ese archivo no es una copia de Vint");
    }
    // Permite elegir otra vez el mismo archivo.
    input.value = "";
  };

  const clear = () => {
    if (!window.confirm("¿Borrar favoritos, playlists e historial de este navegador? No se puede deshacer.")) return;
    player.close();
    library.clear();
  };

  const stats = [
    { label: "Favoritos", value: lib.favorites.length, href: "/library/favorites" },
    { label: "Playlists", value: lib.playlists.length, href: "/library" },
    { label: "Álbumes", value: lib.albums.length, href: "/library?tab=albums" },
    { label: "Artistas", value: lib.artists.length, href: "/library?tab=artists" },
  ];
  const top = Object.entries(lib.plays)
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 5);

  return (
    <>
      <Title>Perfil</Title>
      <div className="grid gap-6 @3xl:grid-cols-[minmax(0,1fr)_20rem] @3xl:items-start">
        <div className="flex min-w-0 flex-col gap-6">
          <section className="rounded-3xl bg-surface p-5 @xl:p-6">
            <div className="flex flex-col items-center gap-4 @xl:flex-row @xl:gap-5">
              <span aria-hidden className="grid size-24 shrink-0 place-items-center rounded-full bg-accent text-4xl font-extrabold">
                {lib.name.trim() ? lib.name.trim()[0].toUpperCase() : <User className="size-10" />}
              </span>
              <label className="w-full min-w-0 text-center @xl:text-left">
                <span className="text-sm text-muted">Cómo te llamamos</span>
                <span className="mt-1 flex items-center gap-2 border-b-2 border-ink/15 focus-within:border-accent">
                  <input
                    value={lib.name}
                    onChange={(e) => library.setName(e.target.value)}
                    maxLength={40}
                    placeholder="Tu nombre"
                    autoComplete="nickname"
                    className="w-full min-w-0 bg-transparent py-1 text-center text-3xl font-extrabold tracking-tight outline-none placeholder:text-ink/30 @xl:text-left"
                  />
                  <Pencil aria-hidden className="size-4 shrink-0 text-muted" />
                </span>
              </label>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-2 @xl:grid-cols-4">
              {stats.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="block rounded-2xl bg-ink/5 p-4 hover:bg-ink/10">
                    <span className="block text-3xl font-extrabold tracking-tight tabular-nums">{s.value}</span>
                    <span className="text-sm text-muted">{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {top.length > 0 && (
            <section className="rounded-3xl bg-surface p-3">
              <h2 className="px-3 pt-2 pb-1 text-xl">Lo que más escuchas</h2>
              <ol>
                {top.map(([id, { name, count }], i) => (
                  <li key={id}>
                    <Link href={`/artist/${id}`} className="flex items-center gap-4 rounded-2xl px-3 py-3 hover:bg-ink/10">
                      <span className="w-5 shrink-0 text-center font-extrabold text-muted tabular-nums">{i + 1}</span>
                      <span className="min-w-0 flex-1 truncate font-bold">{name}</span>
                      <span className="shrink-0 text-sm text-muted tabular-nums">
                        {count} {count === 1 ? "vez" : "veces"}
                      </span>
                      <ChevronRight aria-hidden className="size-4 shrink-0 text-muted" />
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <section className="rounded-3xl bg-surface p-3">
            <h2 className="px-3 pt-2 text-xl">Tus datos</h2>
            <p className="px-3 pt-1 pb-2 text-sm text-muted">
              Vint no tiene cuentas: tu biblioteca vive solo en este navegador. Guarda una copia para no perderla.
            </p>
            <Row icon={Download} title="Descargar copia" hint="Un archivo con toda tu biblioteca" onClick={exportLibrary} />
            <Row icon={Upload} title="Restaurar copia" hint="Se suma a lo que ya tienes" onClick={() => file.current?.click()} />
            <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => void restore(e.currentTarget)} />
            <div className="mx-3 my-1 border-t border-ink/10" />
            <Row icon={Trash2} title="Borrar mis datos" hint="No se puede deshacer" onClick={clear} danger />
          </section>
          <SupportCreator />
        </div>
      </div>
      <p className="mt-8 text-center lg:hidden">
        <ByStudio />
      </p>
    </>
  );
}

function Row({
  icon: Icon,
  title,
  hint,
  danger,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  hint: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left hover:bg-ink/10">
      <span className={`grid size-10 shrink-0 place-items-center rounded-full ${danger ? "bg-accent/15 text-accent" : "bg-ink/10"}`}>
        <Icon aria-hidden className="size-4" />
      </span>
      <span className="min-w-0">
        <span className={`block text-sm font-bold ${danger ? "text-accent" : ""}`}>{title}</span>
        <span className="block text-xs text-muted">{hint}</span>
      </span>
    </button>
  );
}
