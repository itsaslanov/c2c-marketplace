"use client";

import Form from "next/form";
import { usePathname, useSearchParams } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { HOME_COPY } from "@/constants/copy";

// D1 top-nav search (fill, 44, pill, bg, border line → ink-strong on focus). On /search it shows the words you
// searched for, so you can change them instead of typing again. Other pages: empty.
// Reads the URL (useSearchParams), so TopNav renders it inside <Suspense> with the empty view as the fallback.

export function TopNavSearchView({ q = "" }: { q?: string }) {
  return (
    <Form action="/search" role="search" className="flex h-11 flex-1 items-center gap-3 rounded-pill border border-line bg-bg px-4 focus-within:border-ink-strong">
      <Icon name="search" size={20} className="text-muted" />
      <input
        // key: a new search (back/forward, another page) resets the field to the URL's words.
        key={q}
        name="q"
        type="search"
        defaultValue={q}
        placeholder={HOME_COPY.desktopSearchPlaceholder}
        aria-label="Search"
        className="type-body-m h-full flex-1 bg-transparent text-ink-strong outline-none placeholder:text-muted"
      />
    </Form>
  );
}

export function TopNavSearch() {
  const pathname = usePathname();
  const params = useSearchParams();
  return <TopNavSearchView q={pathname === "/search" ? (params.get("q") ?? "") : ""} />;
}
