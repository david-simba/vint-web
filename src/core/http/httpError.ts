export type HttpErrorKind =
  | "network"
  | "timeout"
  | "invalid"
  | "notFound"
  | "rateLimit"
  | "unavailable"
  | "server"
  | "unknown";

const MESSAGES: Record<HttpErrorKind, string> = {
  network: "No hay conexión con el servidor. Revisa tu internet.",
  timeout: "El servidor tardó demasiado en responder.",
  invalid: "La petición no es válida.",
  notFound: "No encontramos lo que buscabas.",
  rateLimit: "Demasiadas peticiones. Espera un minuto.",
  unavailable: "El servicio no está disponible ahora.",
  server: "El servidor falló. Inténtalo de nuevo.",
  unknown: "Algo salió mal. Inténtalo de nuevo.",
};

/** Único tipo de error que sale de la capa HTTP: trae un mensaje listo para mostrar. */
export class HttpError extends Error {
  constructor(
    readonly kind: HttpErrorKind,
    readonly status?: number,
    options?: ErrorOptions,
  ) {
    super(MESSAGES[kind], options);
    this.name = "HttpError";
  }

  /** Fallos pasajeros: tiene sentido volver a intentar. */
  get retryable() {
    return this.kind === "network" || this.kind === "server" || this.kind === "unavailable";
  }

  static fromStatus(status: number) {
    if (status === 400) return new HttpError("invalid", status);
    if (status === 404) return new HttpError("notFound", status);
    if (status === 429) return new HttpError("rateLimit", status);
    if (status === 503) return new HttpError("unavailable", status);
    return new HttpError(status >= 500 ? "server" : "unknown", status);
  }
}

export const getErrorMessage = (error: unknown) => (error instanceof HttpError ? error.message : MESSAGES.unknown);
