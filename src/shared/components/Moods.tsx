"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { exploreQuery } from "@/shared/api/queries";
import { Loading } from "@/shared/components/ui/Loading";
import { ErrorState } from "@/shared/components/ui/States";

/** Los colores de las portadas «This is» de la app, en orden. */
const SLEEVES = [
  "bg-rust text-ink",
  "bg-denim text-ink",
  "bg-teal text-page",
  "bg-brick text-ink",
  "bg-mustard text-page",
  "bg-leaf text-page",
];

export function Moods({ limit }: { limit?: number }) {
  const { data, error, isPending, refetch } = useQuery(exploreQuery);
  if (isPending) return <Loading />;
  if (error) return <ErrorState error={error} retry={refetch} />;
  return (
    <div className="grid grid-cols-2 gap-3 @xl:grid-cols-3 @3xl:grid-cols-4">
      {data?.categories.slice(0, limit).map((c, i) => (
        <Link
          key={c.id}
          href={`/explore?id=${encodeURIComponent(c.id)}`}
          className={`group relative h-28 overflow-hidden rounded-xl p-4 text-lg leading-tight font-extrabold tracking-tight ${SLEEVES[i % SLEEVES.length]}`}
        >
          {c.title}
          {/* Un disco asoma por la esquina. */}
          <span aria-hidden className="vinyl absolute -right-6 -bottom-8 size-24 rounded-full transition-transform duration-500 group-hover:rotate-90" />
        </Link>
      ))}
    </div>
  );
}
