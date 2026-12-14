import { getErrorMessage } from "@/core/http/httpError";
import { Bird } from "./Bird";
import { Button } from "./Button";

function Perched({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center py-10 text-center text-muted">
      <Bird className="mb-4 w-36 opacity-80" />
      {children}
    </div>
  );
}

export function ErrorState({ retry, error, message }: { retry: () => void; error?: unknown; message?: string }) {
  return (
    <div role="alert">
      <Perched>
        <p>{message ?? (error ? getErrorMessage(error) : "No se pudo cargar.")}</p>
        <Button className="mt-4" onClick={() => retry()}>
          Reintentar
        </Button>
      </Perched>
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <Perched>
      <p className="max-w-xs">{children}</p>
    </Perched>
  );
}
