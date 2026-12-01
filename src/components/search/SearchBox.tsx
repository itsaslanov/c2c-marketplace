"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SEARCH_COPY as T } from "@/constants/copy";
import { feedHref, type FeedFilters } from "@/lib/listings/filters";

// Figma M31 "search": 44 high, padding 0/14, gap 8, radius 12, border ink-strong; search icon · text · clear (x).
// Submitting keeps the other filters; clearing removes only the words.
export function SearchBox({ filters }: { filters: FeedFilters }) {
  const router = useRouter();
  const [value, setValue] = useState(filters.q ?? "");

  const go = (q: string) => router.push(feedHref({ ...filters, q: q.trim() || undefined }, "/search"));

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        go(value);
      }}
      className="flex h-11 items-center gap-2 rounded-md border border-ink-strong bg-card px-3.5"
    >
      <Icon name="search" size={20} className="text-ink" />
      <input
        type="search"
        name="q"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={T.placeholder}
        aria-label={T.title}
        enterKeyHint="search"
        className="type-body-m h-full min-w-0 flex-1 bg-transparent text-ink-strong outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            setValue("");
            go("");
          }}
          className="-mr-1.5 flex size-8 items-center justify-center text-muted hover:text-ink"
        >
          <Icon name="x" size={18} label={T.clear} />
        </button>
      )}
    </form>
  );
}
