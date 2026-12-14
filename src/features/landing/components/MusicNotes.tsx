import type { CSSProperties, JSX } from "react";

import type { MusicNote } from "../data/notes.data";

interface MusicNotesProps {
  notes: MusicNote[];
}

export default function MusicNotes({ notes }: MusicNotesProps): JSX.Element {
  return (
    <div className="vint-notes" aria-hidden>
      {notes.map((note, index) => (
        <span
          key={index}
          className={`vint-note${note.light ? " vint-note--light" : ""}`}
          style={
            {
              left: `${note.left}%`,
              top: `${note.top}%`,
              fontSize: `${note.size}px`,
              animationDelay: `${note.delay}s`,
              animationDuration: `${note.duration}s`,
              "--vint-drift": `${note.drift}px`,
            } as CSSProperties
          }
        >
          {note.glyph}
        </span>
      ))}
    </div>
  );
}
