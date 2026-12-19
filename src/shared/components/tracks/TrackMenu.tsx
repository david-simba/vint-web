"use client";

import { ListEnd, ListPlus, ListStart, Plus, Share2, Trash2, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { leaveLayer } from "@/shared/lib/backClose";
import { useState } from "react";
import { share, songPath } from "@/shared/lib/share";
import { library, useLibrary } from "@/shared/store/library";
import { player } from "@/shared/store/player";
import { closeTrackMenu, useTrackMenu, type TrackMenuTarget } from "@/shared/store/trackMenu";

const item = "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-raised";

export function TrackMenu() {
  const current = useTrackMenu((s) => s.target);
  return current && <Menu key={current.track.id} {...current} />;
}

function Menu({ track, playlistId, queued }: TrackMenuTarget) {
  const [picking, setPicking] = useState(false);
  const playlists = useLibrary((s) => s.playlists);
  const router = useRouter();
  const close = closeTrackMenu;
  const run = (action: () => void) => () => {
    action();
    close();
  };

  return (
    <dialog
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-auto w-[min(24rem,92vw)] rounded-2xl bg-surface p-0 text-ink backdrop:bg-black/70"
    >
      <div className="max-h-[70dvh] overflow-y-auto p-3">
        <p className="truncate px-3 pt-1 font-semibold">{track.title}</p>
        <p className="mb-2 truncate px-3 text-sm text-muted">{track.artist}</p>
        {picking ? (
          <>
            {playlists.map((p) => (
              <button key={p.id} type="button" className={item} onClick={run(() => library.addToPlaylist(p.id, track))}>
                <ListPlus className="size-5" />
                <span className="truncate">{p.name}</span>
              </button>
            ))}
            <form
              className="mt-2 flex gap-2 px-1"
              onSubmit={(e) => {
                e.preventDefault();
                const name = String(new FormData(e.currentTarget).get("name")).trim();
                if (name) run(() => library.createPlaylist(name, [track]))();
              }}
            >
              <input name="name" required maxLength={80} placeholder="Nueva playlist" aria-label="Nombre de la nueva playlist" className="min-w-0 flex-1 rounded-xl bg-raised px-3 py-2" />
              <button type="submit" className="rounded-xl bg-accent px-3 font-semibold text-ink">
                Crear
              </button>
            </form>
          </>
        ) : (
          <>
            {!queued && (
              <>
                <button type="button" className={item} onClick={run(() => player.addNext(track))}>
                  <ListStart className="size-5" /> Reproducir a continuación
                </button>
                <button type="button" className={item} onClick={run(() => player.addToQueue(track))}>
                  <ListEnd className="size-5" /> Añadir a la cola
                </button>
              </>
            )}
            <button type="button" className={item} onClick={() => setPicking(true)}>
              <Plus className="size-5" /> Añadir a una playlist
            </button>
            <button type="button" className={item} onClick={run(() => void share(songPath(track)))}>
              <Share2 className="size-5" /> Compartir
            </button>
            {track.artistId && (
              <button
                type="button"
                className={item}
                onClick={run(() => {
                  player.setExpanded(false);
                  const href = `/artist/${track.artistId}`;
                  if (leaveLayer()) router.replace(href);
                  else router.push(href);
                })}
              >
                <User className="size-5" /> Ver artista
              </button>
            )}
            {playlistId && (
              <button type="button" className={item} onClick={run(() => library.removeFromPlaylist(playlistId, track.id))}>
                <Trash2 className="size-5" /> Quitar de esta playlist
              </button>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
