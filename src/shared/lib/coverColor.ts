"use client";

import { useEffect, useState } from "react";

const FALLBACK = "hsl(357 70% 45%)";
const cache = new Map<string, string>();

/** El tono más vivo de la portada, con luminosidad fija para que el texto encima siempre se lea. */
function pick(img: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 16;
  const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0, 16, 16);
  const { data } = ctx.getImageData(0, 0, 16, 16);
  let best = { score: 0, hue: 0, sat: 0 };
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i] / 255, data[i + 1] / 255, data[i + 2] / 255];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const d = max - min;
    if (!d) continue;
    const light = (max + min) / 2;
    const sat = d / (1 - Math.abs(2 * light - 1));
    const score = d * (1 - Math.abs(light - 0.5));
    if (score <= best.score) continue;
    const hue = 60 * (max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
    best = { score, hue, sat };
  }
  if (best.score < 0.08) return "hsl(30 8% 40%)";
  return `hsl(${Math.round(best.hue)} ${Math.round(Math.min(best.sat, 0.75) * 100)}% 45%)`;
}

export function useCoverColor(url: string | null | undefined) {
  const [, setLoaded] = useState(0);

  useEffect(() => {
    if (!url || cache.has(url)) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.referrerPolicy = "no-referrer";
    img.onload = () => {
      try {
        cache.set(url, pick(img));
      } catch {
        cache.set(url, FALLBACK);
      }
      setLoaded((n) => n + 1);
    };
    img.src = url;
  }, [url]);

  return (url && cache.get(url)) || FALLBACK;
}
