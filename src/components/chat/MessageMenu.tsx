"use client";

import { useEffect, useRef } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CHAT_COPY as T } from "@/constants/chat";
import { cn } from "@/lib/cn";

// Figma M9 "message menu" (mobile, after tapping a bubble) / D9 (desktop, from the hover "more" button):
// dimmed screen (#0a0f0d @ 45%), the bubble again, and a menu card (200 / 220 wide, padding 6, radius 14,
// rows 44: icon + Label/M, gap 12; Delete in danger). Native <dialog>: focus trap, Esc and backdrop click close it.
export type MenuAction = "edit" | "copy" | "delete" | "report";

const ITEMS: Record<MenuAction, { icon: IconName; label: string; danger?: boolean }> = {
  edit: { icon: "pencil", label: T.edit },
  copy: { icon: "copy", label: T.copyText },
  delete: { icon: "trash", label: T.deleteForEveryone, danger: true },
  report: { icon: "flag", label: T.report, danger: true },
};

type Props = {
  open: boolean;
  onClose: () => void;
  mine: boolean;
  /** The bubble text, shown above the menu like in M9. */
  text: string;
  actions: MenuAction[];
  onAction: (a: MenuAction) => void;
};

export function MessageMenu({ open, onClose, mine, text, actions, onAction }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={T.messageActions}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-4 backdrop:bg-ink-strong/45 open:flex open:items-center"
    >
      <div className={cn("flex w-full flex-col gap-2", mine ? "items-end" : "items-start")} onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div
          className={cn(
            "type-body-m max-w-[80%] rounded-md px-3.5 py-2.5 whitespace-pre-wrap break-words",
            mine ? "bg-action text-action-ink" : "border border-line bg-card text-ink",
          )}
        >
          {text}
        </div>
        <div role="menu" className="flex w-[200px] flex-col rounded-[14px] border border-line bg-card p-1.5 lg:w-[220px]">
          {actions.map((a) => (
            <button
              key={a}
              type="button"
              role="menuitem"
              onClick={() => onAction(a)}
              className={cn("type-label-m flex h-11 items-center gap-3 rounded-sm px-3 text-left hover:bg-surface", ITEMS[a].danger ? "text-danger" : "text-ink-strong")}
            >
              <Icon name={ITEMS[a].icon} size={20} />
              {ITEMS[a].label}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
