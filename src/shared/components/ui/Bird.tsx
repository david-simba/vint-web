export function Bird({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/colibri.png" alt="" className={`animate-hover-bird pointer-events-none select-none ${className}`} />;
}
