import { Suspense } from "react";
import { JamDialog } from "@/features/jam/JamDialog";
import { Nav } from "@/features/layout/Nav";
import { Shell } from "@/features/layout/Shell";
import { TopBar } from "@/features/layout/TopBar";
import { PlayerDock } from "@/features/player/components/PlayerDock";
import { Providers } from "@/shared/components/Providers";
import { TrackMenu } from "@/shared/components/tracks/TrackMenu";

export default function PlayerLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <Suspense>
        <Nav />
      </Suspense>
      <Suspense>
        <TopBar />
      </Suspense>
      <Shell>{children}</Shell>
      <PlayerDock />
      <TrackMenu />
      <JamDialog />
    </Providers>
  );
}
