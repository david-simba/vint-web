"use client";

import { Share2 } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { share } from "@/shared/lib/share";

export function ShareButton({ path }: { path: string }) {
  return (
    <Button onClick={() => void share(path)}>
      <Share2 className="size-4" /> Compartir
    </Button>
  );
}
