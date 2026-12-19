"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { player, usePlayer } from "@/shared/store/player";
import type { LyricLine, Track } from "@/shared/types";
import { lyricsQuery } from "../queries";
import { Loading } from "@/shared/components/ui/Loading";
import { Empty, ErrorState } from "@/shared/components/ui/States";

// Los mismos tiempos y opacidades que la app de Android.
const SCROLL_MS = 600;
const ACTIVE_OFFSET = 120;
const RESUME_MS = 3000;
// Lo que ocupa el desvanecido arriba y abajo: ahí una línea ya no se lee.
const FADE_TOP = 56;
const FADE_BOTTOM = 72;

const fade = (top: number, bottom: number) => {
  const mask = `linear-gradient(transparent, #000 ${top}px, #000 calc(100% - ${bottom}px), transparent)`;
  return { maskImage: mask, WebkitMaskImage: mask };
};

const NO_LINES: LyricLine[] = [];

function useLyrics(track: Track) {
  const request = useQuery(lyricsQuery(track));
  const lines = request.data?.lines ?? NO_LINES;
  // El selector devuelve la línea, no el tiempo: solo se redibuja al cambiar de verso.
  const active = usePlayer((s) => lines.findLastIndex((l) => l.timeMs <= s.time * 1000));
  return { ...request, lines, active };
}

/** Desliza la caja hasta que la línea `index` quede a `offset` píxeles del borde superior. */
function useGlide(index: number, offset: number, paused = false) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || paused) return;
    const from = el.scrollTop;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const t = still ? 1 : Math.min(1, (now - start) / SCROLL_MS);
      // Se mide en cada cuadro: las líneas cambian de alto mientras tanto.
      const line = el.querySelector<HTMLElement>(`[data-line="${Math.max(0, index)}"]`);
      const to = line ? Math.min(Math.max(0, line.offsetTop - offset), el.scrollHeight - el.clientHeight) : 0;
      el.scrollTop = from + (to - from) * (1 - (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [index, offset, paused]);

  return box;
}

/** Si, mientras la persona desliza, la línea actual dejó de verse. */
function useLostLine(box: React.RefObject<HTMLDivElement | null>, index: number, paused: boolean) {
  const [lost, setLost] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || !paused) return;
    const check = () => {
      const line = el.querySelector<HTMLElement>(`[data-line="${index}"]`);
      if (!line) return setLost(false);
      const middle = line.offsetTop + line.offsetHeight / 2 - el.scrollTop;
      setLost(middle < FADE_TOP || middle > el.clientHeight - FADE_BOTTOM);
    };
    // También al cambiar de verso, aunque nadie deslice.
    const frame = requestAnimationFrame(check);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", check);
    };
  }, [box, index, paused]);

  return paused && lost;
}

const tone = (i: number, active: number) => (i === active ? "opacity-100" : i > active ? "opacity-55" : "opacity-30");

/** Letra a pantalla completa: tocar una línea salta a ella. */
export function Lyrics({ track, fill }: { track: Track; fill?: boolean }) {
  const { lines, active, error, isPending, refetch } = useLyrics(track);
  // Si la persona desliza, el seguimiento espera un momento antes de volver.
  const [touched, setTouched] = useState(0);
  const paused = touched > 0;
  const box = useGlide(active, ACTIVE_OFFSET, paused);
  const hold = () => setTouched((n) => n + 1);
  const lost = useLostLine(box, active, paused);

  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(() => setTouched(0), RESUME_MS);
    return () => clearTimeout(timer);
  }, [touched]);

  if (isPending) return <Loading />;
  if (error) return <ErrorState error={error} retry={refetch} />;
  if (!lines.length) return <Empty>No hay letra sincronizada para esta canción.</Empty>;

  return (
    <div className={`relative ${fill ? "h-full" : ""}`}>
      <div ref={box} onWheel={hold} onTouchMove={hold} className={`no-scrollbar relative overflow-y-auto pt-4 pb-30 ${fill ? "h-full" : "h-[60dvh] lg:h-[calc(var(--np-stack)-4rem)]"}`} style={fade(FADE_TOP, FADE_BOTTOM)}>
        {lines.map((line, i) => (
          <button
            key={i}
            type="button"
            data-line={i}
            aria-current={i === active ? "true" : undefined}
            onClick={() => {
              setTouched(0);
              player.seek(line.timeMs / 1000);
            }}
            className={`block w-full text-left text-2xl font-extrabold tracking-tight transition-[opacity,padding] duration-400 hover:opacity-100 ${
              i === active ? "py-4" : "py-2"
            } ${tone(i, active)}`}
          >
            {line.text || "♪"}
          </button>
        ))}
      </div>
      {lost && (
        <button type="button" onClick={() => setTouched(0)} className="absolute bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-page shadow-xl">
          Volver a la línea actual
        </button>
      )}
    </div>
  );
}

/** Tarjeta con unas pocas líneas: la anterior arriba, la actual respira. */
export function LyricsCard({
  track,
  short,
  onOpen = () => player.setExpanded(true, "lyrics"),
}: {
  track: Track;
  /** Unas cuatro líneas, para el celular. */
  short?: boolean;
  onOpen?: () => void;
}) {
  const { lines, active } = useLyrics(track);
  const box = useGlide(active - 1, 0);
  if (!lines.length) return null;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="mt-4 block w-full rounded-xl bg-[color-mix(in_srgb,var(--tint)_70%,#101014)] p-4 text-left"
    >
      <span className="block text-sm font-extrabold">Letra</span>
      <div ref={box} className={`relative mt-1 block overflow-hidden ${short ? "h-52" : "h-60"}`} style={fade(active > 1 ? (short ? 24 : 44) : 0, short ? 24 : 52)}>
        {lines.map((line, i) => (
          <span
            key={i}
            data-line={i}
            className={`block text-xl leading-tight font-extrabold tracking-tight transition-[opacity,padding] duration-400 ${
              i === active ? "py-4" : "py-1.5"
            } ${tone(i, active)}`}
          >
            {line.text || "♪"}
          </span>
        ))}
        <span className="block h-44" />
      </div>
      {short && <span className="mt-3 inline-block rounded-full bg-ink px-4 py-2 text-xs font-bold text-page">Ver letra completa</span>}
    </button>
  );
}
