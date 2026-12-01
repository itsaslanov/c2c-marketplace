import Link from "next/link";
import { connection } from "next/server";
import { buttonStyles } from "@/components/ui/Button";
import { ListingCard } from "@/components/ui/ListingCard";
import { HOME_COPY } from "@/constants/copy";
import { formatTimeAgo } from "@/lib/format";
import { getFeedPage, parseFeedFilters } from "@/lib/listings/feed";
import { CategoryChips } from "./CategoryChips";
import { FilterSidebar } from "./FilterSidebar";
import { SortMenu } from "./SortMenu";

// Grid: mobile 2-up gap 12 · tablet 3-up gap 16 · desktop 4-up gap 24 (3-up while the sidebar squeezes it).
export const feedGridClass = "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:gap-6 xl:grid-cols-4";

// The part of the home page that depends on the URL (filters), so it renders inside <Suspense>.
// Mobile (M1): category chips + "Recently added" (H3) + "See all".
// Desktop (D1): 240 sidebar + gap 48 + results (H2 + sort, grid, load more).
export async function HomeFeed({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filters = parseFeedFilters(await searchParams);
  const { items, nextCursor } = await getFeedPage(filters);
  // "2h ago" needs the current time. Cache Components only allows new Date() after
  // connection() marks this part as per-request (it's already inside <Suspense>).
  await connection();
  const now = new Date();

  return (
    <div className="lg:page-container lg:flex lg:gap-12 lg:pb-24">
      <aside className="hidden w-60 shrink-0 lg:block">
        <FilterSidebar filters={filters} />
      </aside>

      <div className="min-w-0 flex-1">
        <CategoryChips filters={filters} />

        <section className="flex flex-col gap-4 px-4 pt-8 md:px-6 lg:gap-6 lg:p-0">
          <div className="flex items-baseline justify-between lg:items-center">
            <h2 className="type-h3 text-ink-strong lg:type-h2">{HOME_COPY.sectionTitle}</h2>
            <Link href="/search" className="type-label-s text-muted lg:hidden">
              {HOME_COPY.seeAll}
            </Link>
            <div className="hidden lg:block">
              <SortMenu filters={filters} />
            </div>
          </div>

          {items.length > 0 ? (
            <div className={feedGridClass}>
              {items.map((l) => (
                <ListingCard
                  key={l.id}
                  href={`/listings/${l.id}`}
                  title={l.title}
                  price={l.price}
                  condition={l.condition}
                  likes={l.likes}
                  photoUrl={l.photoUrl}
                  status={l.status}
                  meta={`${l.area} · ${formatTimeAgo(l.createdAt, now)}`}
                />
              ))}
            </div>
          ) : (
            <p className="type-body-m py-12 text-center text-muted">{HOME_COPY.empty}</p>
          )}

          {/* Figma "load more": padding 24/0/8/0, gap 10, Secondary M 220 + Body/S hint.
              TODO(listings): auto-load FEED_AUTO_PAGES pages on scroll first, then show this. */}
          {nextCursor && (
            <div className="flex flex-col items-center gap-2.5 pt-6 pb-2">
              <button type="button" className={buttonStyles({ type: "secondary", size: "m", className: "w-[220px]" })}>
                {HOME_COPY.loadMore}
              </button>
              <p className="type-body-s text-muted">{HOME_COPY.loadMoreHint}</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/** Shown while HomeFeed loads: same grid with empty card shapes. */
export function HomeFeedSkeleton() {
  return (
    <div className="lg:page-container lg:flex lg:gap-12 lg:pb-24">
      <div className="hidden w-60 shrink-0 lg:block" />
      <div className="flex-1 px-4 pt-8 md:px-6 lg:p-0">
        <div className={feedGridClass}>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="aspect-[4/5] animate-pulse rounded-md bg-surface" />
              <div className="h-4 w-3/4 animate-pulse rounded-sm bg-surface" />
              <div className="h-4 w-1/2 animate-pulse rounded-sm bg-surface" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
