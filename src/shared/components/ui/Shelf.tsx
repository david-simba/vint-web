"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const arrow =
  "absolute top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-ink/15 bg-page/90 text-ink shadow-xl shadow-black/60 backdrop-blur transition hover:scale-110 hover:bg-raised active:scale-95";

/** Fila horizontal: se recorre con flechas en vez de barra, y en táctil deslizando. */
export function Shelf({ children }: { children: React.ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const el = row.current!;
    const measure = () => {
      const left = el.scrollLeft > 4;
      const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
      setEdges((e) => (e.left === left && e.right === right ? e : { left, right }));
    };
    // El observador avisa al empezar y cada vez que cambia el ancho.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    Array.from(el.children).forEach((child) => observer.observe(child));
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, [children]);

  const move = (direction: 1 | -1) => row.current!.scrollBy({ left: direction * row.current!.clientWidth * 0.8 });

  return (
    <div className="relative">
      <div ref={row} className="flex gap-4 overflow-x-auto scroll-smooth p-1 no-scrollbar motion-reduce:scroll-auto">
        {children}
      </div>
      {edges.left && (
        <button type="button" aria-label="Ver anteriores" onClick={() => move(-1)} className={`${arrow} left-1`}>
          <ChevronLeft />
        </button>
      )}
      {edges.right && (
        <button type="button" aria-label="Ver más" onClick={() => move(1)} className={`${arrow} right-1`}>
          <ChevronRight />
        </button>
      )}
    </div>
  );
}
