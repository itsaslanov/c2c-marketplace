"use client";

import { useEffect } from "react";

// Next 16 (cacheComponents + partial prefetching) shows a new page's static shell first and streams its metadata
// in afterwards, so on client navigation the document has no <title> for a moment (~300 ms on a listing) and the
// browser tab shows the bare URL. Like a normal page load, keep the previous title until the new one arrives:
// while no real <title> has text, a placeholder <title> holds the last one; it's removed as soon as a real one
// shows up. MutationObserver callbacks run before the next paint, so the tab never shows the URL.
export function TitleKeeper() {
  useEffect(() => {
    const titles = document.getElementsByTagName("title"); // live list, cheap to re-check
    let placeholder: HTMLTitleElement | null = null;
    let last = document.title;

    const check = () => {
      let real: HTMLTitleElement | null = null;
      for (const t of titles) {
        if (t !== placeholder && t.textContent) {
          real = t;
          break;
        }
      }
      if (real) {
        last = real.textContent ?? last;
        if (placeholder) {
          placeholder.remove();
          placeholder = null;
        }
      } else if (!placeholder && last) {
        placeholder = document.createElement("title");
        placeholder.textContent = last;
        document.head.appendChild(placeholder);
      }
    };

    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
    return () => {
      observer.disconnect();
      placeholder?.remove();
    };
  }, []);

  return null;
}
