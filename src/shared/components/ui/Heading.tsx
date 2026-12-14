export function Title({ children }: { children: React.ReactNode }) {
  return <h1 className="mb-6 text-4xl md:text-6xl">{children}</h1>;
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-2xl">{title}</h2>
      {children}
    </section>
  );
}
