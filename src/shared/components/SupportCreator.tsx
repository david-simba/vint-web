import { Coffee } from "lucide-react";

const KOFI = "https://ko-fi.com/davidsimbaec";

/** Apoyo voluntario al creador. Abre aparte para no cortar la música. */
export function SupportCreator({ compact, className = "" }: { compact?: boolean; className?: string }) {
  if (compact) {
    return (
      <a
        href={KOFI}
        target="_blank"
        rel="noopener"
        title="Apoya al creador"
        aria-label="Apoya al creador en Ko-fi"
        className={`flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-accent to-sun p-2.5 text-sm font-bold text-page hover:brightness-110 ${className}`}
      >
        <Coffee className="size-4" /> <span className="hidden xl:inline">Apoya al creador</span>
      </a>
    );
  }
  return (
    <div className={`max-w-sm rounded-2xl bg-surface p-5 ${className}`}>
      <p className="font-extrabold tracking-tight">Apoya al creador</p>
      <p className="mt-1 text-sm text-muted">Vint es gratis y lo hace una sola persona. Si te gusta, invítame un café.</p>
      <a
        href={KOFI}
        target="_blank"
        rel="noopener"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent to-sun px-5 py-2.5 text-sm font-bold text-page hover:brightness-110"
      >
        <Coffee className="size-4" /> Invítame un café
      </a>
    </div>
  );
}
