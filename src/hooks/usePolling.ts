"use client";

import { useCallback, useEffect, useRef } from "react";

// Polling with two savings (chat v1, CLAUDE.md):
// - Paused while the tab is hidden; checks immediately when it becomes visible again.
// - Backs off while idle: each poll that finds nothing new doubles the wait (base → … → max).
//   New data, or bump() after the user does something, resets it to the base interval.
// `tick` returns true when it found something new. Runs never overlap.
type Options = { baseMs: number; maxMs: number; enabled?: boolean };

export function usePolling(tick: () => Promise<boolean>, { baseMs, maxMs, enabled = true }: Options) {
  const tickRef = useRef(tick);
  const delay = useRef(baseMs);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const running = useRef(false);
  const runNow = useRef<() => void>(() => {});

  useEffect(() => {
    tickRef.current = tick;
  });

  useEffect(() => {
    if (!enabled) return;
    let stopped = false;

    const schedule = () => {
      clearTimeout(timer.current);
      if (stopped || document.hidden) return; // hidden: wait for visibilitychange
      timer.current = setTimeout(run, delay.current);
    };

    async function run() {
      if (stopped || running.current || document.hidden) return;
      running.current = true;
      try {
        const gotNew = await tickRef.current();
        delay.current = gotNew ? baseMs : Math.min(delay.current * 2, maxMs);
      } catch {
        delay.current = Math.min(delay.current * 2, maxMs); // network hiccup: also back off
      } finally {
        running.current = false;
        schedule();
      }
    }

    const onVisibility = () => {
      if (document.hidden) {
        clearTimeout(timer.current);
      } else {
        delay.current = baseMs;
        void run(); // catch up right away
      }
    };

    runNow.current = () => {
      delay.current = baseMs;
      clearTimeout(timer.current);
      void run();
    };

    document.addEventListener("visibilitychange", onVisibility);
    schedule();
    return () => {
      stopped = true;
      clearTimeout(timer.current);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [baseMs, maxMs, enabled]);

  /** Reset the back-off and poll now (e.g. right after sending a message). */
  return useCallback(() => runNow.current(), []);
}
