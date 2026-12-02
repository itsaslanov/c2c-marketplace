"use client";

import { useState } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { MODERATION_COPY as T } from "@/constants/moderation";

// M23 / D21: a suspended user taps "Chat with seller" → "You can't chat right now" sheet instead of opening a chat.
// (The server refuses chats from suspended users anyway; this just explains it.)
export function SuspendedChatButton({ label, until, className }: { label: string; until: string | null; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonStyles({ fullWidth: true, className })}>
        {label}
      </button>
      <ResponsiveDialog open={open} onClose={() => setOpen(false)} title={T.cantChatTitle}>
        <div className="flex flex-col items-start gap-4">
          <span className="flex size-14 items-center justify-center rounded-full bg-danger-soft text-danger">
            <Icon name="shield" size={24} />
          </span>
          <p className="type-body-m text-muted">{T.cantChatBody(until)}</p>
          <Button fullWidth onClick={() => setOpen(false)}>
            {T.gotIt}
          </Button>
        </div>
      </ResponsiveDialog>
    </>
  );
}
