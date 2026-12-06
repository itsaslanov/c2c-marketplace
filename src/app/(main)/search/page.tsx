import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { FeedList } from "@/components/home/FeedList";
import { FilterSidebar } from "@/components/home/FilterSidebar";
import { HomeFeedSkeleton } from "@/components/home/HomeFeed";
import { SortMenu } from "@/components/home/SortMenu";
import { filterSummaryLine } from "@/components/search/filter-summary";
import { SearchBox } from "@/components/search/SearchBox";
import { SearchToolbar } from "@/components/search/SearchToolbar";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { AREA_COPY } from "@/constants/areas";
import { HOME_COPY, SEARCH_COPY as T } from "@/constants/copy";
import { getFeedPage } from "@/lib/listings/feed";
import { feedHref, feedQuery, parseFeedFilters } from "@/lib/listings/filters";
import { getSession } from "@/lib/session";

export const metadata = { title: "Search" };

// Search: Figma M31 results · M32 filters sheet · M34 no results (mobile), D26 results · D27 no results (desktop).
// Every filter lives in the URL (/search?q=desk&category=furniture&city=busan…), like the home feed.
export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Suspense fallback={<HomeFeedSkeleton />}>
      <SearchView searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchView({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filters = parseFeedFilters(await searchParams);
  await connection(); // "2h" times use the current time
  const session = await getSession();
  const { items, nextCursor } = await getFeedPage(filters, null, new Date(), session?.user.id);
  const query = feedQuery(filters);
  const clearAll = feedHref({ q: filters.q, conditions: [], sort: "newest" }, "/search");

  const empty = (
    // M34 / D27 empty state: padding 80/8/40/8, gap 14, centered: 72 circle + search icon, H2, Body/M muted, "Clear filters".
    <div className="flex flex-col items-center gap-3.5 px-2 pt-20 pb-10 text-center lg:pt-12">
      <span className="flex size-[72px] items-center justify-center rounded-full bg-surface text-ink">
        <Icon name="search" size={28} />
      </span>
      <h2 className="type-h2 text-ink-strong">
        <span className="lg:hidden">{filters.q ? T.noResultsFor(filters.q) : T.nothingMatches}</span>
        <span className="hidden lg:inline">{T.nothingMatches}</span>
      </h2>
      <p className="type-body-m max-w-sm text-muted">{T.tryAgain}</p>
      <Link href={clearAll} className={buttonStyles({ size: "m" })}>
        {T.clearFilters}
      </Link>
    </div>
  );

  return (
    <>
      {/* M31 header: back + "Search" (H3) */}
      <header className="flex items-center gap-3 px-4 pt-3 pb-3 lg:hidden">
        <Link href="/" className="-ml-2 flex size-11 items-center justify-center text-ink">
          <Icon name="chevron-left" label={AREA_COPY.back} />
        </Link>
        <p className="type-h3 text-ink-strong" aria-hidden="true">{T.title}</p>
      </header>

      {/* D26 page head: padding 48/120/40/120, gap 12. Its headline is the only <h1> (screen-reader-only on mobile). */}
      <div className="page-container flex flex-col gap-3 lg:pt-12 lg:pb-10">
        <p className="type-meta hidden text-muted lg:block">{HOME_COPY.eyebrow}</p>
        <h1 className="type-display-l text-ink-strong max-lg:sr-only">
          {filters.q ? (items.length > 0 ? T.resultsFor(filters.q) : T.noResultsFor(filters.q)) : T.allListings}
        </h1>
        <p className="type-body-l hidden text-muted lg:block">{filterSummaryLine(filters)}</p>
      </div>

      <div className="lg:page-container lg:flex lg:gap-12 lg:pb-24">
        <aside className="hidden w-60 shrink-0 lg:block">
          <FilterSidebar filters={filters} basePath="/search" loggedIn={!!session} />
        </aside>

        {/* M31 body: padding 8/20, gap 16 */}
        <div className="flex min-w-0 flex-1 flex-col gap-4 px-5 pt-2 pb-8 lg:gap-6 lg:p-0">
          <div className="flex flex-col gap-4 lg:hidden">
            <SearchBox key={filters.q ?? ""} filters={filters} />
            <SearchToolbar key={query} filters={filters} loggedIn={!!session} />
          </div>

          <div className="hidden items-center justify-between lg:flex">
            <h2 className="type-h2 text-ink-strong">{T.newest}</h2>
            <SortMenu filters={filters} basePath="/search" />
          </div>

          {items.length > 0 ? <FeedList key={query} initialItems={items} initialCursor={nextCursor} query={query} /> : empty}
        </div>
      </div>
    </>
  );
}
