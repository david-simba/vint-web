export function IconButton({ label, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform hover:bg-ink/10 active:scale-90 disabled:opacity-30 ${className}`}
    />
  );
}
