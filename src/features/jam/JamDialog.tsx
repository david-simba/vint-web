"use client";

import { Check, Copy, LogOut, Radio, Share2, Users, X } from "lucide-react";
import { useState } from "react";
import { Button, buttonStyle } from "@/shared/components/ui/Button";
import { IconButton } from "@/shared/components/ui/IconButton";
import { HttpError } from "@/core/http/httpError";
import { jam, jamCode, jamLink, useJam } from "@/shared/store/jam";
import { player } from "@/shared/store/player";

/** Abre la ventana de la sala: crear una, o compartir y salir de la actual. */
export function JamDialog() {
  const open = useJam((s) => s.open);
  return open && <Panel />;
}

function Panel() {
  const id = useJam((s) => s.id);
  const status = useJam((s) => s.status);
  const members = useJam((s) => s.members);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const close = () => jam.setOpen(false);

  const create = async () => {
    setBusy(true);
    try {
      await jam.create();
    } catch {
      player.notify("No se pudo crear la sala. Inténtalo de nuevo.");
    } finally {
      setBusy(false);
    }
  };

  const link = id ? jamLink(id) : "";
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      player.notify("No se pudo copiar el enlace");
    }
  };
  const share = () => navigator.share({ title: "Escucha conmigo en Vint", url: link }).catch(() => {});

  return (
    <dialog
      ref={(el) => {
        if (el && !el.open) el.showModal();
      }}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-label="Escuchar juntos"
      className="m-auto w-[min(26rem,92vw)] rounded-2xl bg-surface p-0 text-ink backdrop:bg-black/70"
    >
      <div className="p-5">
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-ink">
            <Radio className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold tracking-tight">Escuchar juntos</h2>
            <p className="text-sm text-muted">
              {id ? "Todos oyen lo mismo al mismo tiempo y todos pueden añadir canciones." : "Escuchen la misma música a la vez. Invita con un enlace o un código."}
            </p>
          </div>
          <IconButton label="Cerrar" onClick={close}>
            <X />
          </IconButton>
        </div>

        {id ? (
          <>
            <p className="mt-5 flex items-center gap-2 text-sm font-semibold">
              <Users className="size-4 text-accent" />
              {status === "connecting" ? "Conectando…" : members === 1 ? "Solo tú por ahora" : `${members} personas escuchando`}
            </p>
            <p className="mt-3 text-sm text-muted">
              Código <span className="ml-1 text-2xl font-extrabold tracking-widest text-ink uppercase select-all">{id}</span>
            </p>
            <div className="mt-2 flex items-center gap-2 rounded-xl bg-raised p-1.5 pl-3">
              <input readOnly value={link} aria-label="Enlace de la sala" onFocus={(e) => e.currentTarget.select()} className="min-w-0 flex-1 bg-transparent text-sm" />
              <Button primary onClick={copy} className="px-4 py-2">
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? "Copiado" : "Copiar"}
              </Button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {typeof navigator !== "undefined" && "share" in navigator && (
                <Button onClick={share}>
                  <Share2 className="size-4" /> Compartir
                </Button>
              )}
              <Button
                onClick={() => {
                  jam.leave();
                  close();
                }}
              >
                <LogOut className="size-4" /> Salir de la sala
              </Button>
            </div>
          </>
        ) : (
          <>
            <Button primary disabled={busy} onClick={create} className="mt-5 w-full justify-center">
              {busy ? "Creando la sala…" : "Crear sala e invitar"}
            </Button>
            <div aria-hidden className="my-4 flex items-center gap-3 text-xs text-muted">
              <span className="h-px flex-1 bg-ink/10" />o<span className="h-px flex-1 bg-ink/10" />
            </div>
            <JoinForm />
          </>
        )}
      </div>
    </dialog>
  );
}

/** Entrar a la sala de otra persona, como en la app de Android. */
function JoinForm() {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const join = async (event: React.FormEvent) => {
    event.preventDefault();
    const code = jamCode(text);
    if (!code) return setError("Ese código no es válido");
    setBusy(true);
    setError(null);
    try {
      await jam.join(code);
    } catch (cause) {
      const missing = cause instanceof HttpError && cause.kind === "notFound";
      setError(missing ? "Esa sala ya no existe" : "No se pudo conectar. Inténtalo de nuevo.");
      setBusy(false);
    }
  };

  return (
    <form onSubmit={join}>
      <div className="flex items-center gap-2 rounded-full bg-raised p-1.5 pl-4">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
          aria-label="Código o enlace de la sala"
          placeholder="Código o enlace de la sala"
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="go"
          className="min-w-0 flex-1 bg-transparent text-base outline-none"
        />
        <button type="submit" disabled={busy || !text.trim()} className={`px-4! py-2! ${buttonStyle(true)}`}>
          {busy ? "Entrando…" : "Unirme"}
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-center text-sm text-accent">
          {error}
        </p>
      )}
    </form>
  );
}
