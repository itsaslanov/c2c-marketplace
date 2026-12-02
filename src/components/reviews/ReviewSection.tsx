import { Avatar } from "@/components/ui/Avatar";
import { Stars } from "@/components/ui/Stars";
import { CHAT_COPY } from "@/constants/chat";
import { REVIEW_COPY as T, reviewTagLabel } from "@/constants/reviews";
import type { getReviewSummary, getReviewsFor } from "@/lib/reviews/queries";

// Figma M6 / D6 · Seller reviews.
// Summary card (padding 20, gap 24, radius 16, border): score (Display/L) + stars + "23 reviews" · bars per
// "went well" chip (label Body/S + count, track 6 high surface, fill brand).
// Review rows (padding 16/0, gap 8, bottom border): avatar 36 + name (Label/M) + stars + date (Body/S muted) ·
// text (Body/M) · chips (brand-soft pills, Label/S brand) · "Bought: <title>" (Body/S muted).
type Summary = Awaited<ReturnType<typeof getReviewSummary>>;
type Review = Awaited<ReturnType<typeof getReviewsFor>>[number];

const dateFmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

export function ReviewSection({ summary, reviews }: { summary: Summary; reviews: Review[] }) {
  if (summary.count === 0) return <p className="type-body-m py-10 text-center text-muted">{T.none}</p>;
  const maxTag = Math.max(1, ...summary.tags.map((t) => t.count));

  return (
    <div className="flex flex-col gap-6">
      <section className="flex items-center gap-6 rounded-[16px] border border-line p-5">
        <div className="flex shrink-0 flex-col items-center gap-1">
          <span className="type-display-l text-ink-strong">{(summary.average ?? 0).toFixed(1)}</span>
          <Stars rating={summary.average ?? 0} size={14} />
          <span className="type-body-s text-muted">{T.count(summary.count)}</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {summary.tags
            .filter((t) => t.count > 0)
            .sort((a, b) => b.count - a.count)
            .map((t) => (
              <div key={t.slug} className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <span className="type-body-s text-ink">{t.label}</span>
                  <span className="type-body-s text-muted">{t.count}</span>
                </div>
                <div className="h-1.5 rounded-full bg-surface">
                  <div className="h-1.5 rounded-full bg-brand" style={{ width: `${(t.count / maxTag) * 100}%` }} />
                </div>
              </div>
            ))}
        </div>
      </section>

      <ul className="flex flex-col">
        {reviews.map((r) => (
          <li key={r.id} className="flex flex-col gap-2 border-b border-line py-4">
            <div className="flex items-center gap-2.5">
              <Avatar size={36} src={r.reviewerAvatarUrl} />
              <div className="flex flex-col gap-0.5">
                <span className="type-label-m text-ink-strong">{r.reviewerName || CHAT_COPY.deletedUser}</span>
                <span className="flex items-center gap-2">
                  <Stars rating={r.rating} size={12} />
                  <span className="type-body-s text-muted">{dateFmt.format(r.createdAt)}</span>
                </span>
              </div>
            </div>
            {r.body && <p className="type-body-m whitespace-pre-line text-ink">{r.body}</p>}
            {r.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {r.tags.map((t) => (
                  <span key={t} className="type-label-s rounded-pill bg-brand-soft px-2.5 py-1 text-brand">
                    {reviewTagLabel(t)}
                  </span>
                ))}
              </div>
            )}
            <span className="type-body-s text-muted">{r.role === "buyer" ? T.bought(r.listingTitle) : T.sold(r.listingTitle)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
