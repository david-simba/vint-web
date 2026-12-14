/** Firma del estudio. Abre aparte para no cortar la música. */
export function ByStudio({ className = "" }: { className?: string }) {
  return (
    <a href="https://ds-studio-ec.vercel.app" target="_blank" rel="noopener" className={`text-xs font-bold whitespace-nowrap text-muted hover:text-ink ${className}`}>
      by DS Studio
    </a>
  );
}
