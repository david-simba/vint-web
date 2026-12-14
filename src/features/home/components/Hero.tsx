"use client";

import { Bird } from "@/shared/components/ui/Bird";
import { Wave } from "@/shared/components/ui/Wave";
import { usePlayer } from "@/shared/store/player";

export function Hero({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  const playing = usePlayer((s) => s.playing);
  return (
    <header className="relative overflow-hidden rounded-2xl bg-linear-to-br from-brick via-[#6d1c24] to-surface px-6 pt-8 pb-16 @3xl:px-8">
      <Bird className="absolute -top-2 -right-8 w-44 @lg:right-2 @lg:w-56 @3xl:w-64" />
      <div className="relative pt-28 @lg:max-w-[62%] @lg:pt-0">
        <h1 className="text-4xl leading-[0.95] text-balance @3xl:text-5xl">{title}</h1>
        <p className="mt-3 max-w-sm font-semibold text-ink/80">{text}</p>
        <div className="mt-6 flex flex-wrap gap-2">{children}</div>
      </div>
      <Wave count={48} playing={playing} className="absolute inset-x-4 bottom-3 h-12 text-sun/40" />
    </header>
  );
}
