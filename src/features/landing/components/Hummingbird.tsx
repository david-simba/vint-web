import type { JSX } from "react";
import Image from "next/image";

import { vintImages } from "../data/vint.data";

interface HummingbirdProps {
  className?: string;
  sizes: string;
  /** Imagen sobre el pliegue (LCP): carga inmediata y con prioridad alta. */
  eager?: boolean;
}

export default function Hummingbird({
  className = "",
  sizes,
  eager = false,
}: HummingbirdProps): JSX.Element {
  return (
    <Image
      src={vintImages.hummingbird}
      alt={vintImages.hummingbirdAlt}
      width={1302}
      height={1302}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={`vint-float ${className}`}
    />
  );
}
