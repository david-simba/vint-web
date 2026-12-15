"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { getQueryClient, setErrorNotifier } from "@/core/query/queryClient";
import { syncLibrary } from "@/shared/store/library";
import { jam } from "@/shared/store/jam";
import { player } from "@/shared/store/player";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => setErrorNotifier(player.notify), []);
  // La biblioteca se lee después de hidratar, para que servidor y navegador coincidan.
  useEffect(() => syncLibrary(), []);
  useEffect(() => jam.restore(), []);
  return <QueryClientProvider client={getQueryClient()}>{children}</QueryClientProvider>;
}
