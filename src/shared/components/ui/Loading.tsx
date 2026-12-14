import { Wave } from "./Wave";

export function Loading() {
  return (
    <div role="status" aria-label="Cargando" className="py-12 text-center">
      <Wave count={9} className="mx-auto h-10 w-24 text-accent" />
      <p className="late mt-4 text-sm text-muted">El servidor está despertando, puede tardar un minuto.</p>
    </div>
  );
}
