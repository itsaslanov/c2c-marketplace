"use client";

import { Chip } from "@/components/ui/Chip";
import { ADMIN_COPY as T, ADMIN_NOTE_TEMPLATES } from "@/constants/admin";

const NOTE_MAX = 500; // same cap as the textarea and cleanNote() on the server

// Reason templates above the internal note (A2 report decision, A5 user actions).
// A click adds the template's text to the note (or fills it when empty); the admin can still edit it.
export function NoteTemplates({ note, onChange, disabled }: { note: string; onChange: (note: string) => void; disabled?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="type-meta text-muted">{T.noteTemplates}</span>
      <div className="flex flex-wrap gap-1.5">
        {ADMIN_NOTE_TEMPLATES.map((t) => {
          const used = note.includes(t.text);
          return (
            <Chip
              key={t.key}
              selected={used}
              disabled={disabled || used}
              title={t.text}
              onClick={() => onChange((note.trim() ? `${note.trim()} ${t.text}` : t.text).slice(0, NOTE_MAX))}
              className="h-8 px-3"
            >
              {t.label}
            </Chip>
          );
        })}
      </div>
    </div>
  );
}
