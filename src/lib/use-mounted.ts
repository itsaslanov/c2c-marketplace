"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * false during SSR and hydration, true after. For UI that depends on browser-only state
 * (e.g. the saved theme): render a same-size placeholder until then, so there's no hydration mismatch.
 * useSyncExternalStore instead of useEffect + setState: no extra render, no lint warning.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
