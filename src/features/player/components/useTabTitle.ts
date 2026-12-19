import { useEffect } from "react";

/** Pone la canción que suena en la pestaña. Next reescribe el título al navegar, así que se vigila. */
export function useTabTitle(title: string | null) {
  useEffect(() => {
    if (!title) return;
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => {
      observer.disconnect();
      document.title = "Vint";
    };
  }, [title]);
}
