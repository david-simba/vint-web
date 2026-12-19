"use client";

import { Download, Upload } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/shared/components/ui/Button";
import { SupportCreator } from "@/shared/components/SupportCreator";
import { Title } from "@/shared/components/ui/Heading";
import { exportLibrary, importLibrary } from "@/shared/store/backup";
import { library, useLibrary } from "@/shared/store/library";
import { player } from "@/shared/store/player";

export function ProfilePage() {
  const name = useLibrary((s) => s.name);

  const file = useRef<HTMLInputElement>(null);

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

  return (
    <>
      <Title>Perfil</Title>
      <label className="block">
        <span className="text-sm text-muted">Cómo te llamamos</span>
        <input
          value={name}
          onChange={(e) => library.setName(e.target.value)}
          maxLength={40}
          className="mt-1 block w-full max-w-sm rounded-xl bg-surface px-4 py-3"
        />
      </label>
      <p className="mt-6 max-w-prose text-sm text-muted">
        Vint no tiene cuentas. Tu biblioteca se guarda solo en este navegador. Descarga una copia para no perderla o
        para llevarla a otro equipo.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={exportLibrary}>
          <Download className="size-4" /> Descargar copia
        </Button>
        <Button onClick={() => file.current?.click()}>
          <Upload className="size-4" /> Restaurar copia
        </Button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => void restore(e.currentTarget)} />
      </div>
      <Button className="mt-4" onClick={clear}>
        Borrar mis datos
      </Button>
      <SupportCreator className="mt-10" />
    </>
  );
}
