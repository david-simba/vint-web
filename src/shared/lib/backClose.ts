import { useEffect, useEffectEvent } from "react";

const KEY = "vintLayer";
const mounted = new Set<number>();

const layer = (): number => window.history.state?.[KEY] ?? 0;

/**
 * Hace que "atrás" cierre una pantalla superpuesta en vez de cambiar de página.
 * `depth` dice cuál va encima: 1 el reproductor, 2 la letra.
 */
export function useBackClose(depth: number, enabled: boolean, close: () => void) {
  const onClose = useEffectEvent(close);

  useEffect(() => {
    if (!enabled) return;
    mounted.add(depth);
    if (layer() !== depth) window.history.pushState({ ...window.history.state, [KEY]: depth }, "");
    const onPop = () => layer() < depth && onClose();
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      mounted.delete(depth);
      // Cerrada con su botón: se quita su entrada del historial. Tras un tick, porque en
      // desarrollo React desmonta y vuelve a montar.
      setTimeout(() => {
        if (!mounted.has(depth) && layer() === depth) window.history.back();
      });
    };
  }, [depth, enabled]);
}

/** Antes de navegar desde una de esas pantallas. Si devuelve `true`, hay que reemplazar su entrada. */
export function leaveLayer() {
  if (!layer()) return false;
  window.history.replaceState({ ...window.history.state, [KEY]: 0 }, "");
  return true;
}
