import { create } from "zustand";
import { API_URL } from "@/core/config";
import { http } from "@/core/http/httpClient";
import { HttpError } from "@/core/http/httpError";
import type { JamCommand, JamSnapshot } from "@/shared/types";
import { player, usePlayer } from "./player";

type JamState = {
  id: string | null;
  /** `connecting` también cubre la reconexión automática tras perder la red. */
  status: "off" | "connecting" | "live";
  members: number;
  open: boolean;
};

export const useJam = create<JamState>()(() => ({ id: null, status: "off", members: 0, open: false }));

const set = useJam.setState;
const KEY = "vint:jam";
let source: EventSource | null = null;
// Identifies this tab: on reconnect the server replaces its stream instead of counting one more.
const listenerId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
let lastRev = 0;

export const jamLink = (id: string) => `${location.origin}/jam/${id}`;

/** El código de una sala, tanto si se escribe tal cual como si se pega su enlace. */
export function jamCode(text: string) {
  const code = text.trim().toLowerCase().split(/[?#]/)[0].replace(/\/+$/, "").split("/").pop() ?? "";
  return /^[a-z0-9]{4,12}$/.test(code) ? code : null;
}

function send(command: JamCommand) {
  const id = useJam.getState().id;
  if (!id) return;
  // La respuesta llega también por el stream; aquí solo importa avisar si la sala ya no existe.
  http(`/jam/${id}/commands`, { body: command }).catch((error) => {
    if (error instanceof HttpError && error.kind === "notFound") ended();
    else player.notify("No se pudo enviar el cambio a la sala");
  });
}

function ended() {
  leave();
  player.notify("La sala terminó");
}

function connect(id: string) {
  source?.close();
  lastRev = 0;
  set({ id, status: "connecting", members: 0 });
  sessionStorage.setItem(KEY, id);
  player.bindRoom(send);

  const stream = new EventSource(`${API_URL}/jam/${id}/events?client=${listenerId}`);
  source = stream;
  stream.addEventListener("state", (event) => {
    const snap = JSON.parse((event as MessageEvent<string>).data) as JamSnapshot;
    if (snap.rev <= lastRev) return;
    lastRev = snap.rev;
    set({ status: "live", members: snap.members });
    player.sync(snap);
  });
  stream.onerror = () => {
    // CLOSED: el servidor respondió con un error (la sala ya no existe). Si no, el navegador reintenta solo.
    if (stream.readyState === EventSource.CLOSED) ended();
    else set({ status: "connecting" });
  };
}

function leave() {
  source?.close();
  source = null;
  sessionStorage.removeItem(KEY);
  const wasIn = useJam.getState().id !== null;
  set({ id: null, status: "off", members: 0 });
  if (wasIn) player.bindRoom(null);
}

export const jam = {
  /** Abre una sala con lo que está sonando y devuelve su código. */
  async create() {
    const { queue, index, playing, time } = usePlayer.getState();
    const room = await http<JamSnapshot>("/jam", {
      body: { queue: queue.slice(0, 300), index: Math.min(index, 299), playing, position: time },
    });
    connect(room.id);
    return room.id;
  },

  /** Entra a una sala existente. Debe llamarse desde un clic: el navegador solo deja sonar tras un gesto. */
  async join(id: string) {
    await http<JamSnapshot>(`/jam/${id}`);
    connect(id);
  },

  peek: (id: string) => http<JamSnapshot>(`/jam/${id}`),

  leave,
  setOpen: (open: boolean) => set({ open }),

  /** Tras recargar la página, vuelve a la sala en la que estaba. */
  restore() {
    const id = sessionStorage.getItem(KEY);
    if (id && !useJam.getState().id) connect(id);
  },
};
