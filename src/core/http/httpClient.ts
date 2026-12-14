import { API_URL, REQUEST_TIMEOUT_MS } from "@/core/config";
import { HttpError } from "./httpError";

type Options = { body?: unknown; signal?: AbortSignal };

/** GET, o POST si hay `body`. Falla siempre con HttpError, salvo que quien llama cancele. */
export async function http<T>(path: string, { body, signal }: Options = {}): Promise<T> {
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, REQUEST_TIMEOUT_MS);
  const cancel = () => controller.abort();
  signal?.addEventListener("abort", cancel);
  if (signal?.aborted) cancel();

  try {
    const res = await fetch(`${API_URL}${path}`, {
      method: body ? "POST" : "GET",
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    if (!res.ok) throw HttpError.fromStatus(res.status);
    return (await res.json()) as T;
  } catch (error) {
    // La cancelación es de TanStack Query: no es un fallo.
    if (error instanceof HttpError || signal?.aborted) throw error;
    if (timedOut) throw new HttpError("timeout", undefined, { cause: error });
    // fetch lanza TypeError sin red o con CORS; un JSON roto es cosa del servidor.
    throw new HttpError(error instanceof TypeError ? "network" : "server", undefined, { cause: error });
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", cancel);
  }
}
