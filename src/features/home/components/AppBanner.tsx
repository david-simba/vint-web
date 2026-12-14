import { Download } from "lucide-react";
import { buttonStyle } from "@/shared/components/ui/Button";

const DOWNLOAD_URL = "https://ds-studio-ec.vercel.app/vint-beats#descargar";

/** Invita a instalar la app. Abre en otra pestaña para no cortar lo que está sonando. */
export function AppBanner() {
  return (
    <aside aria-label="App para Android" className="relative mt-6 overflow-hidden rounded-2xl bg-linear-to-r from-[#10262b] to-surface p-6 @2xl:flex @2xl:min-h-52 @2xl:flex-col @2xl:items-start @2xl:justify-center @2xl:pr-72 @3xl:pl-8">
      <h2 className="text-2xl text-balance">Lleva Vint en tu Android</h2>
      <p className="mt-1 max-w-md font-semibold text-ink/70">Escucha sin conexión y deja que el DJ elija lo que sigue.</p>
      <a href={DOWNLOAD_URL} target="_blank" rel="noopener" className={`mt-4 ${buttonStyle(true)}`}>
        <Download className="size-4" /> Descargar APK
      </a>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/app-screens.webp" alt="" className="pointer-events-none absolute top-1/2 right-6 hidden h-44 w-auto -translate-y-1/2 @2xl:block" />
    </aside>
  );
}
