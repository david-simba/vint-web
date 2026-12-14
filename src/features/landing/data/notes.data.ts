export interface MusicNote {
  glyph: string;
  /** Posición de salida dentro del contenedor, en %. */
  left: number;
  top: number;
  /** Tamaño en px. */
  size: number;
  /** Deriva horizontal en px (negativa = hacia la izquierda). */
  drift: number;
  delay: number;
  duration: number;
  light?: boolean;
}

/** Notas que salen de la cabeza del colibrí del hero. */
export const heroNotes: MusicNote[] = [
  { glyph: "♪", left: 62, top: 22, size: 26, drift: 30, delay: 0, duration: 5.2 },
  { glyph: "♫", left: 78, top: 30, size: 22, drift: -24, delay: 1.3, duration: 5.8, light: true },
  { glyph: "♬", left: 50, top: 28, size: 20, drift: -36, delay: 2.6, duration: 6.2 },
  { glyph: "♪", left: 88, top: 20, size: 18, drift: 20, delay: 3.8, duration: 5.4, light: true },
  { glyph: "♫", left: 68, top: 14, size: 24, drift: 14, delay: 4.7, duration: 6, },
];

/** Notas alrededor del colibrí del bloque Vint Radio. */
export const radioNotes: MusicNote[] = [
  { glyph: "♪", left: 66, top: 18, size: 24, drift: 28, delay: 0.4, duration: 5.4 },
  { glyph: "♫", left: 82, top: 28, size: 20, drift: -22, delay: 1.8, duration: 6, light: true },
  { glyph: "♬", left: 54, top: 24, size: 22, drift: -34, delay: 3.1, duration: 5.6 },
  { glyph: "♪", left: 90, top: 16, size: 16, drift: 18, delay: 4.4, duration: 6.2, light: true },
];
