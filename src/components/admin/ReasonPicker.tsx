"use client";

import { Chip } from "@/components/ui/Chip";
import { ADMIN_COPY as T } from "@/constants/admin";
import { MODERATION_REASONS, type ModerationReason } from "@/constants/moderation";

// Reason for a warning / suspension / ban (A2 report decision, A5 user actions). One pick, click again to clear.
// The user sees its label + standard explanation in their banner; the internal note below stays admin-only.
export function ReasonPicker({ value, onChange, disabled }: { value: ModerationReason | null; onChange: (value: ModerationReason | null) => void; disabled?: boolean }) {
  const picked = MODERATION_REASONS.find((r) => r.slug === value);
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="type-label-s mb-1.5 text-ink-strong">{T.reasonPick}</legend>
      <div className="flex flex-wrap gap-1.5">
        {MODERATION_REASONS.map((r) => (
          <Chip key={r.slug} selected={value === r.slug} disabled={disabled} title={r.explain} onClick={() => onChange(value === r.slug ? null : r.slug)} className="h-8 px-3">
            {r.label}
          </Chip>
        ))}
      </div>
      <p className="type-meta text-muted">{picked ? picked.explain : T.reasonNone}</p>
    </fieldset>
  );
}
