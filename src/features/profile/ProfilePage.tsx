"use client";

import { Button } from "@/shared/components/ui/Button";
import { SupportCreator } from "@/shared/components/SupportCreator";
import { Title } from "@/shared/components/ui/Heading";
import { library, useLibrary } from "@/shared/store/library";
import { player } from "@/shared/store/player";

export function ProfilePage() {
  const name = useLibrary((s) => s.name);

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
        Vint no tiene cuentas. Tu biblioteca se guarda solo en este navegador: si borras sus datos, se pierde.
      </p>
      <Button className="mt-4" onClick={clear}>
        Borrar mis datos
      </Button>
      <SupportCreator className="mt-10" />
    </>
  );
}
