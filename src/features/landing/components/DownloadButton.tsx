import type { JSX } from "react";
import { Download } from "lucide-react";

import { vintLinks } from "../data/vint.data";

interface DownloadButtonProps {
  label: string;
  size?: "md" | "lg";
}

export default function DownloadButton({
  label,
  size = "md",
}: DownloadButtonProps): JSX.Element {
  return (
    <a
      href={vintLinks.apk}
      className={`vint-btn-apk vint-btn-apk--${size}`}
    >
      <Download size={size === "lg" ? 22 : 20} strokeWidth={2.4} aria-hidden />
      {label}
    </a>
  );
}
