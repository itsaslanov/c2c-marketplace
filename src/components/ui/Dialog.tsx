"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Figma: <BottomSheet> (mobile) and <Modal> (desktop). Both use the native <dialog>,
// which gives focus trapping, Esc to close and a backdrop for free.
type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
};

function useDialog(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      // Open but not modal (e.g. the page was hidden and shown again after a navigation): it would sit in the
      // page under other content with no backdrop. Reopen it as a modal so it goes back to the top layer.
      if (dialog.open && !dialog.matches(":modal")) dialog.close();
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) dialog.close();
  }, [open]);
  // Close on unmount, or when Next hides the page on navigation: a dialog must not outlive its page.
  useEffect(() => {
    const dialog = ref.current;
    return () => dialog?.close();
  }, []);
  return ref;
}

// Close when the backdrop (the <dialog> itself, outside the panel) is clicked.
function onBackdropClick(onClose: () => void) {
  return (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) onClose();
  };
}

const backdrop = "backdrop:bg-scrim/40 open:flex";

// BottomSheet: full width, radius 24 on top, padding 28/24/36/24, gap 16, title Heading/H2.
export function BottomSheet({ open, onClose, title, children, className }: DialogProps) {
  const ref = useDialog(open);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={onBackdropClick(onClose)}
      aria-label={title}
      className={cn(
        backdrop,
        "mt-auto mb-0 w-full max-w-none flex-col gap-4 rounded-t-3xl bg-card px-6 pt-7 pb-9 text-ink",
        className,
      )}
    >
      <h2 className="type-h2 text-ink-strong">{title}</h2>
      {children}
    </dialog>
  );
}

// Modal: 440 wide, padding 32, radius 20, gap 16. Head: title (Heading/H2) + close (x).
export function Modal({ open, onClose, title, children, className }: DialogProps) {
  const ref = useDialog(open);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={onBackdropClick(onClose)}
      aria-label={title}
      className={cn(backdrop, "m-auto w-[440px] max-w-[calc(100%-32px)] flex-col gap-4 rounded-lg bg-card p-8 text-ink", className)}
    >
      <div className="flex items-center">
        <h2 className="type-h2 flex-1 text-ink-strong">{title}</h2>
        <button type="button" onClick={onClose} className="-m-2 rounded-full p-2 text-ink hover:bg-surface">
          <Icon name="x" label="Close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}

// Desktop (lg, 1024px+) gets the Modal, smaller screens the BottomSheet. Same props as both.
const desktopQuery = "(min-width: 64rem)";
function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(desktopQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function ResponsiveDialog(props: DialogProps) {
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(desktopQuery).matches, () => false);
  return isDesktop ? <Modal {...props} /> : <BottomSheet {...props} />;
}
