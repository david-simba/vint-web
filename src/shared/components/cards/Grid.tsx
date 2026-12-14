export function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-5 @xl:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-5">{children}</div>;
}
