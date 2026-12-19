import { Download, X } from "lucide-react";
import { buttonStyle } from "@/shared/components/ui/Button";
import { IconButton } from "@/shared/components/ui/IconButton";
import { library, useLibrary } from "@/shared/store/library";

const DOWNLOAD_URL = "/app";

/** Invita a instalar la app. Abre en otra pestaña para no cortar lo que está sonando. */
export function AppBanner() {
  const hidden = useLibrary((s) => s.hideAppBanner);
  if (hidden) return null;

  return (
    <aside aria-label="App para Android" className="relative mt-6 overflow-hidden rounded-2xl bg-linear-to-r from-[#10262b] to-surface p-6 @2xl:flex @2xl:min-h-52 @2xl:flex-col @2xl:items-start @2xl:justify-center @2xl:pr-72 @3xl:pl-8">
      <h2 className="pr-8 text-2xl text-balance">Lleva Vint en tu Android</h2>
      <p className="mt-1 max-w-md font-semibold text-ink/70">Escucha sin conexión y deja que el DJ elija lo que sigue.</p>
      <a href={DOWNLOAD_URL} target="_blank" rel="noopener" className={`mt-4 ${buttonStyle(true)}`}>
        <Download className="size-4" /> Descargar APK
      </a>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/app-screens.webp" alt="" className="pointer-events-none absolute top-1/2 right-6 hidden h-44 w-auto -translate-y-1/2 @2xl:block" />
      <IconButton label="Quitar este aviso" onClick={library.hideAppBanner} className="absolute! top-2 right-2">
        <X className="size-5 text-muted" />
      </IconButton>
    </aside>
  );
}
