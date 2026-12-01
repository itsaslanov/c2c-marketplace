// Shared client-side state for the heart, keyed by listing id, so every SaveButton for the same listing
// (e.g. the photo heart and the desktop heart on the listing page) shows the same saved state + count.
// Browser-only module state; no React context needed. Safe to import from client components.

export type SaveState = { saved: boolean; count: number; failed?: boolean };

const states = new Map<string, SaveState>();
const listeners = new Map<string, Set<() => void>>();

export function getSaveState(listingId: string): SaveState | undefined {
  return states.get(listingId);
}

export function setSaveState(listingId: string, next: SaveState) {
  states.set(listingId, next);
  listeners.get(listingId)?.forEach((notify) => notify());
}

export function subscribeSaveState(listingId: string, notify: () => void) {
  let set = listeners.get(listingId);
  if (!set) listeners.set(listingId, (set = new Set()));
  set.add(notify);
  return () => {
    set.delete(notify);
    // Nobody shows this listing anymore: forget it, so the next page render starts from fresh server data.
    if (set.size === 0) {
      listeners.delete(listingId);
      states.delete(listingId);
    }
  };
}
