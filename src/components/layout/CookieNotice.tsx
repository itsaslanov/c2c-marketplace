"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { COOKIE_NOTICE_COPY as T, COOKIE_NOTICE_STORAGE_KEY } from "@/constants/copy";
import { cn } from "@/lib/cn";

// First-visit cookie notice, bottom of the screen. We only set essential cookies (sign-in + security),
// so it informs and offers "Got it" instead of Accept / Reject. Dismissal is kept in localStorage.
// Read through useSyncExternalStore: the server snapshot says "dismissed" so nothing renders on the
// server and there's no hydration mismatch; the browser then shows it only if it was never dismissed.

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const isDismissed = () => {
  try {
    return localStorage.getItem(COOKIE_NOTICE_STORAGE_KEY) !== null;
  } catch {
    return true; // storage blocked: don't nag on every page
  }
};
const dismiss = () => {
  try {
    localStorage.setItem(COOKIE_NOTICE_STORAGE_KEY, "1");
  } catch {}
  listeners.forEach((fn) => fn());
};

/**
 * Centered floating bar at the bottom, inside the page side margins (lines up with the content grid).
 * Desktop (sm+): one row, icon + text left, actions right. Mobile: stacked card with full-width actions.
 * `aboveTabBar`: the (main) shell has a fixed mobile TabBar (1px border + 56px tabs + max(20px, safe area)),
 * so the bar sits 12px above it there, on every phone.
 */
export function CookieNotice({ aboveTabBar = false }: { aboveTabBar?: boolean }) {
  const dismissed = useSyncExternalStore(subscribe, isDismissed, () => true);
  if (dismissed) return null;

  return (
    <div className={cn("pointer-events-none fixed inset-x-0 z-50 lg:bottom-6", aboveTabBar ? "bottom-[calc(69px_+_max(20px,env(safe-area-inset-bottom)))]" : "bottom-4")}>
      <div className="page-container flex justify-center">
        <div
          role="region"
          aria-label={T.title}
          className="pointer-events-auto flex w-full max-w-[880px] flex-col gap-4 rounded-lg border border-line bg-card p-4 shadow-lg dark:shadow-none sm:flex-row sm:items-center sm:gap-6 sm:py-4 sm:pr-4 sm:pl-5"
        >
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:items-center">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon name="cookie" />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5">
              <p className="type-label-m text-ink-strong">{T.title}</p>
              <p className="type-body-s text-muted">{T.body}</p>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <Link
              href="/privacy#cookies"
              prefetch={false}
              className={buttonStyles({ type: "secondary", size: "m", className: "flex-1 sm:flex-none" })}
            >
              {T.learnMore}
            </Link>
            <Button size="m" onClick={dismiss} className="flex-1 sm:flex-none">
              {T.accept}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
