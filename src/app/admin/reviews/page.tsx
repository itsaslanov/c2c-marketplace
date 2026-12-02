import Link from "next/link";
import { Suspense } from "react";
import { AdminActionButton } from "@/components/admin/AdminActionButton";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_COPY as T } from "@/constants/admin";
import { setReviewHidden } from "@/lib/admin/actions";
import { getAdminReviews, type ReviewFilter } from "@/lib/admin/queries";
import { cn } from "@/lib/cn";

// A6 · Reviews: Review 220 · Rating 80 · Text (fill) · Flag 180 · action 80. ?show=flagged|hidden
const COLS = "grid grid-cols-[220px_80px_minmax(0,1fr)_180px_80px] items-center gap-4 px-5 py-3";
const FILTERS: ReviewFilter[] = ["all", "flagged", "hidden"];

export default function AdminReviewsPage({ searchParams }: PageProps<"/admin/reviews">) {
  return (
    <>
      <AdminHeader title={T.reviewsTitle} subtitle={T.reviewsIntro} />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-surface" />}>
        <Reviews searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Reviews({ searchParams }: { searchParams: PageProps<"/admin/reviews">["searchParams"] }) {
  const { show } = await searchParams;
  const filter = FILTERS.find((f) => f === show) ?? "all";
  const rows = await getAdminReviews(filter);

  return (
    <>
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <Link
            key={f}
            href={f === "all" ? "/admin/reviews" : `/admin/reviews?show=${f}`}
            aria-current={f === filter ? "page" : undefined}
            className={cn("type-label-s rounded-pill px-3 py-1.5", f === filter ? "bg-ink-strong text-card" : "bg-surface text-muted hover:text-ink")}
          >
            {T.reviewFilters[f]}
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-lg border border-line bg-card">
        <div className="min-w-[900px]">
          <div className={cn(COLS, "type-meta bg-surface text-muted")}>
            <span>{T.reviewCols.review}</span>
            <span>{T.reviewCols.rating}</span>
            <span>{T.reviewCols.text}</span>
            <span>{T.reviewCols.flag}</span>
            <span />
          </div>
          {rows.length === 0 && <p className="type-body-m p-10 text-center text-muted">{T.noReviews}</p>}
          {rows.map((r) => {
            const flagged = r.swap || r.abusive;
            return (
              <div key={r.id} className={cn(COLS, "border-t border-line", r.hiddenAt && "opacity-60")}>
                <span className="flex min-w-0 flex-col">
                  <span className="type-label-m truncate text-ink-strong">
                    <Link href={`/admin/users/${r.reviewerId}`} className="hover:underline">
                      {r.reviewer.name}
                    </Link>
                    {" → "}
                    <Link href={`/admin/users/${r.revieweeId}`} className="hover:underline">
                      {r.reviewee.name}
                    </Link>
                  </span>
                  <span className="type-meta truncate text-muted">{r.listing.title}</span>
                </span>
                <span className="flex items-center gap-1 text-ink-strong">
                  <Icon name="star" size={16} filled className="text-star" />
                  <span className="type-label-m">{r.rating.toFixed(1)}</span>
                </span>
                <span className={cn("type-body-s line-clamp-2", r.body ? "text-ink" : "text-muted")}>{r.body || T.noText}</span>
                <span className="flex flex-wrap gap-1">
                  {r.hiddenAt && <Badge>{T.hidden}</Badge>}
                  {r.swap && <Badge tone="warning">{T.flagSwap}</Badge>}
                  {r.abusive && <Badge tone="danger">{T.flagAbusive}</Badge>}
                  {!flagged && !r.hiddenAt && <span className="type-body-s text-muted">—</span>}
                </span>
                <AdminActionButton
                  action={setReviewHidden.bind(null, r.id, !r.hiddenAt, flagged ? (r.abusive ? T.flagAbusive : T.flagSwap) : "")}
                  label={r.hiddenAt ? T.unhide : T.hide}
                  tone={!r.hiddenAt && flagged ? "danger" : "muted"}
                />
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
