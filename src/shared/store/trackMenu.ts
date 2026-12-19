import { create } from "zustand";
import type { Track } from "@/shared/types";

export type TrackMenuTarget = { track: Track; playlistId?: string; queued?: boolean };

export const useTrackMenu = create<{ target: TrackMenuTarget | null }>()(() => ({ target: null }));

export const openTrackMenu = (target: TrackMenuTarget) => useTrackMenu.setState({ target });
export const closeTrackMenu = () => useTrackMenu.setState({ target: null });
