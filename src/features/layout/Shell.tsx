"use client";

import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { useCurrentTrack } from "@/shared/store/player";
import { LibraryPanel } from "@/features/layout/LibraryPanel";
import { NowPanel } from "@/features/player/components/NowPanel";
import { Loading } from "@/shared/components/ui/Loading";

/** En escritorio son tres columnas con scroll propio; en celular, una página normal. */
export function Shell({ children }: { children: React.ReactNode }) {
  const track = useCurrentTrack();
  const bottom = track ? "lg:bottom-24" : "lg:bottom-2";

  return (
    <>
      <Suspense>
        <LibraryPanel className={`fixed top-16 left-2 hidden w-20 lg:flex xl:w-72 ${bottom}`} />
      </Suspense>
      <Suspense>
        <ScrollTop />
      </Suspense>
      <main
        id="content"
        className={`@container overflow-x-clip lg:fixed lg:top-16 lg:left-24 lg:overflow-y-auto lg:rounded-xl lg:bg-[#16161b] xl:left-76 ${bottom} ${
          track ? "lg:right-84 xl:right-100" : "lg:right-2"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 pt-6 pb-44 lg:px-6 lg:pb-10">
          <Suspense fallback={<Loading />}>{children}</Suspense>
        </div>
      </main>
      <NowPanel track={track} className={`top-16 right-2 w-80 xl:w-96 ${bottom}`} />
    </>
  );
}

/** El contenedor con scroll no se reinicia solo al cambiar de página. */
function ScrollTop() {
  const path = usePathname();
  const last = useRef(path);
  useEffect(() => {
    if (last.current === path) return;
    last.current = path;
    document.getElementById("content")?.scrollTo(0, 0);
  }, [path]);
  return null;
}
