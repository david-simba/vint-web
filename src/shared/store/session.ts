import type { Track } from "@/shared/types";
import type { Repeat } from "./player";

/** Lo que hace falta para seguir donde se quedó tras recargar. */
export type Session = {
  queue: Track[];
  index: number;
  time: number;
  duration: number;
  volume: number;
  shuffle: boolean;
  repeat: Repeat;
  /** Orden previo al modo aleatorio. */
  ordered: Track[];
};

const KEY = "vint:session";

export function readSession(): Session | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "null") as Session | null;
    return Array.isArray(saved?.queue) && saved.queue[saved.index] ? saved : null;
  } catch {
    return null;
  }
}

export function writeSession(session: Session) {
  try {
    localStorage.setItem(KEY, JSON.stringify(session));
  } catch {
    // Almacenamiento lleno o bloqueado: simplemente no se recuerda.
  }
}

export const clearSession = () => localStorage.removeItem(KEY);
