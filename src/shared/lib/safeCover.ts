// El enlace lo puede escribir cualquiera: solo se cargan portadas de donde salen las de verdad.
const COVER_HOSTS = /(^|\.)(googleusercontent\.com|ytimg\.com|ggpht\.com)$/;

export function safeCover(url: string | null) {
  try {
    const parsed = new URL(url ?? "");
    return parsed.protocol === "https:" && COVER_HOSTS.test(parsed.hostname) ? parsed.href : null;
  } catch {
    return null;
  }
}
