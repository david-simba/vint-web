import { Music } from "lucide-react";

export function Cover({ src, className = "", round = false }: { src: string | null; className?: string; round?: boolean }) {
  const shape = `${round ? "rounded-full" : "rounded-lg"} ${className}`;
  if (!src) {
    return (
      <span className={`grid place-items-center bg-linear-to-br from-accent to-sun text-page ${shape}`}>
        <Music className="size-1/3" />
      </span>
    );
  }
  // Portadas de Google ya redimensionadas: no pasan por el optimizador de Next.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" loading="lazy" referrerPolicy="no-referrer" className={`object-cover ${shape}`} />;
}
