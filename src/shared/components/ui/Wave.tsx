/** Alturas fijas a partir de un texto: la misma canción dibuja siempre la misma onda. */
function heights(seed: string, count: number) {
  let n = 7;
  for (const c of seed) n = (n * 31 + c.charCodeAt(0)) >>> 0;
  return Array.from({ length: count }, (_, i) => {
    n = (n * 1103515245 + 12345) >>> 0;
    const envelope = 0.55 + 0.45 * Math.abs(Math.sin(i / 5));
    return Math.round((25 + ((n >>> 16) % 75)) * envelope);
  });
}

/** Barras de ecualizador. Son decorativas: no miden el audio. */
export function Wave({ count = 4, playing = true, className = "" }: { count?: number; playing?: boolean; className?: string }) {
  return (
    <span aria-hidden className={`flex items-center justify-between gap-[2px] ${className}`}>
      {heights("vint", count).map((h, i) => (
        <span
          key={i}
          className={`w-full max-w-1.5 rounded-full bg-current ${playing ? "animate-bar" : ""}`}
          style={{ height: `${h}%`, animationDelay: `${-(i % 7) * 0.17}s` }}
        />
      ))}
    </span>
  );
}
