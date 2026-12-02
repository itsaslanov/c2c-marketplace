"use client";

import { Icon } from "@/components/ui/Icon";
import { CHAT_COPY as T } from "@/constants/chat";
import { cn } from "@/lib/cn";
import type { ChatMessage } from "@/lib/chat/types";

// One text bubble (M3 / M9 / M10, D9). Out = action bubble, in = card + border, padding 10/14.
// Deleted: outline bubble "This message was deleted" (Body/S muted). Meta under it: "Edited · 14:06" / "Editing…".
// Mobile: tap the bubble → message menu (M9). Desktop: hover actions next to the bubble (D9: pencil · trash · more
// in a 2px-padded card, buttons 32, radius 8); someone else's message only gets "more" (Copy text / Report).

const desktop = () => window.matchMedia("(min-width: 64rem)").matches;
const timeFmt = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });

type Props = {
  message: ChatMessage;
  mine: boolean;
  /** This bubble is being edited in the composer (M10 "Editing…"). */
  editing: boolean;
  /** Still inside the edit window (CHAT_CONFIG.editMinutes). */
  canEdit: boolean;
  onMenu: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

function HoverButton({ icon, label, onClick, strong }: { icon: "pencil" | "trash" | "more"; label: string; onClick: () => void; strong?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={cn("flex size-8 items-center justify-center rounded-[8px] text-ink hover:bg-surface", strong && "bg-surface")}>
      <Icon name={icon} size={18} label={label} />
    </button>
  );
}

export function TextMessage({ message: m, mine, editing, canEdit, onMenu, onEdit, onDelete }: Props) {
  if (m.deleted) {
    return (
      <div className={cn("type-body-s max-w-[80%] rounded-md border border-line px-3.5 py-2.5 text-muted", mine ? "self-end" : "self-start")}>
        {T.deletedMessage}
      </div>
    );
  }

  const meta = editing ? T.editing : m.editedAt ? T.edited(timeFmt.format(new Date(m.editedAt))) : null;
  return (
    <div className={cn("group flex flex-col gap-1", mine ? "items-end" : "items-start")}>
      <div className={cn("flex max-w-[80%] items-center gap-2", mine ? "flex-row" : "flex-row-reverse")}>
        <div className="hidden shrink-0 gap-0.5 rounded-[10px] border border-line bg-card p-0.5 lg:group-focus-within:flex lg:group-hover:flex">
          {mine && canEdit && <HoverButton icon="pencil" label={T.edit} onClick={onEdit} />}
          {mine && <HoverButton icon="trash" label={T.delete} onClick={onDelete} />}
          <HoverButton icon="more" label={T.more} onClick={onMenu} strong />
        </div>
        <div
          role="button"
          tabIndex={0}
          aria-haspopup="menu"
          onClick={() => !desktop() && onMenu()}
          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onMenu())}
          className={cn(
            "type-body-m min-w-0 rounded-md px-3.5 py-2.5 whitespace-pre-wrap break-words outline-none focus-visible:ring-2 focus-visible:ring-ink-strong",
            mine ? "bg-action text-action-ink" : "border border-line bg-card text-ink",
            editing && "ring-2 ring-brand",
          )}
        >
          {m.body}
        </div>
      </div>
      {meta && <span className="type-body-s text-muted">{meta}</span>}
    </div>
  );
}
