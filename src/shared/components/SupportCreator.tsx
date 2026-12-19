import { Coffee, Smartphone } from "lucide-react";
import { buttonStyle } from "@/shared/components/ui/Button";

const KOFI = "https://ko-fi.com/davidsimbaec";

/** Apoyo voluntario al creador y, antes, la app de Android. Abren aparte para no cortar la música. */
export function SupportCreator({ compact, className = "" }: { compact?: boolean; className?: string }) {
  if (compact) {
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        <a
          href="/app"
          target="_blank"
          rel="noopener"
          title="Descargar la app"
          aria-label="Descargar la app para Android"
          className="flex items-center justify-center gap-2 rounded-full bg-raised p-2.5 text-sm font-bold hover:bg-ink/20"
        >
          <Smartphone className="size-4" /> <span className="hidden xl:inline">Descargar la app</span>
        </a>
        <a
          href={KOFI}
          target="_blank"
          rel="noopener"
          title="Apoya al creador"
          aria-label="Apoya al creador en Ko-fi"
          className="flex items-center justify-center gap-2 rounded-full bg-accent p-2.5 text-sm font-bold text-ink hover:brightness-110"
        >
          <Coffee className="size-4" /> <span className="hidden xl:inline">Apoya al creador</span>
        </a>
      </div>
    );
  }
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <a href="/app" target="_blank" rel="noopener" className={`justify-center ${buttonStyle()}`}>
        <Smartphone className="size-4" /> Descargar la app
      </a>
      <div className="rounded-3xl bg-surface p-5">
        <p className="font-extrabold tracking-tight">Apoya al creador</p>
        <p className="mt-1 text-sm text-muted">Vint es gratis y lo hace una sola persona. Si te gusta, invítame un café.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={KOFI}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink hover:brightness-110"
          >
            <Coffee className="size-4" /> Invítame un café
          </a>
        </div>
      </div>
    </div>
  );
}
