"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { getErrorMessage, HttpError } from "@/core/http/httpError";
import { Button } from "@/shared/components/ui/Button";
import { Title } from "@/shared/components/ui/Heading";
import { library } from "@/shared/store/library";
import { importPlaylist, parseImportLink, type ImportSource } from "./importPlaylist";

export function ImportPage() {
  const [invalid, setInvalid] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const job = useMutation({
    mutationFn: async (source: ImportSource) => {
      const { title, tracks, missing } = await importPlaylist(source, (done, total) => setProgress({ done, total }));
      const id = tracks.length ? library.createPlaylist(title, tracks) : null;
      return { id, title, count: tracks.length, missing };
    },
    // El error se explica aquí mismo, sin el aviso general.
    meta: { silent: true },
  });

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const source = parseImportLink(String(new FormData(e.currentTarget).get("url")));
    setInvalid(!source);
    setProgress({ done: 0, total: 0 });
    if (source) job.mutate(source);
    else job.reset();
  };

  const error = invalid
    ? "Pega el enlace de una playlist de Spotify o de YouTube."
    : job.error instanceof HttpError && job.error.kind === "notFound"
      ? "La playlist es privada o no existe."
      : job.error
        ? getErrorMessage(job.error)
        : job.data && !job.data.id
          ? "No encontré canciones en esa playlist."
          : null;
  const result = job.data?.id ? job.data : null;

  return (
    <>
      <Title>Importar playlist</Title>
      <p className="mb-4 text-muted">Desde un enlace público de Spotify o de YouTube.</p>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          name="url"
          required
          maxLength={300}
          placeholder="https://open.spotify.com/playlist/…"
          aria-label="Enlace de la playlist"
          className="min-w-0 flex-1 rounded-full bg-surface px-4 py-3"
        />
        <Button type="submit" primary disabled={job.isPending} className="justify-center">
          Importar
        </Button>
      </form>

      <div role="status" className="mt-5">
        {error && <p className="text-accent">{error}</p>}
        {job.isPending && (
          <>
            <p>{progress.total ? `Buscando canciones: ${progress.done} de ${progress.total}` : "Leyendo la playlist…"}</p>
            {progress.total > 0 && <progress value={progress.done} max={progress.total} className="mt-2 w-full accent-accent" />}
            <p className="mt-1 text-sm text-muted">No salgas de esta página hasta que termine.</p>
          </>
        )}
        {result && (
          <>
            <p>
              Importé {result.count} canciones en «{result.title}».{" "}
              <Link href={`/library/${result.id}`} className="font-semibold text-accent underline">
                Abrir playlist
              </Link>
            </p>
            {result.missing.length > 0 && (
              <details className="mt-3 text-sm text-muted">
                <summary>No encontré {result.missing.length}</summary>
                <ul className="mt-2 space-y-1">
                  {result.missing.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </>
  );
}
