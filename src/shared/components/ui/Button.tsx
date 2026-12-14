export const buttonStyle = (primary?: boolean) =>
  `inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform active:scale-95 disabled:opacity-40 ${
    primary ? "bg-linear-to-r from-accent to-sun text-page hover:brightness-110" : "bg-ink/10 hover:bg-ink/20"
  }`;

export function Button({
  primary,
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return <button type="button" {...props} className={`${buttonStyle(primary)} ${className}`} />;
}
