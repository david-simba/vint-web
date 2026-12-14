import { environmentManager, MutationCache, QueryClient } from "@tanstack/react-query";
import { getErrorMessage, HttpError } from "@/core/http/httpError";

let notify: (message: string) => void = () => {};

/** Quién enseña el aviso cuando falla una acción. */
export const setErrorNotifier = (notifier: (message: string) => void) => void (notify = notifier);

function createQueryClient() {
  return new QueryClient({
    // Las consultas muestran su error en la pantalla; las acciones, con un aviso.
    mutationCache: new MutationCache({
      onError: (error, _variables, _result, mutation) => {
        if (!mutation.meta?.silent) notify(getErrorMessage(error));
      },
    }),
    defaultOptions: {
      queries: {
        staleTime: 10 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        retry: (failures, error) => error instanceof HttpError && error.retryable && failures < 2,
        refetchOnWindowFocus: false,
        // Sin red preferimos el mensaje de error a una carga que no termina.
        networkMode: "always",
      },
      mutations: { networkMode: "always" },
    },
  });
}

let browserClient: QueryClient | undefined;

/** Un cliente por petición en el servidor y uno solo en el navegador. */
export function getQueryClient() {
  if (environmentManager.isServer()) return createQueryClient();
  return (browserClient ??= createQueryClient());
}
