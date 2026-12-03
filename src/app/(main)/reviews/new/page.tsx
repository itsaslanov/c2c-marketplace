/* eslint-disable @next/next/no-img-element -- 56px listing thumbnail */
import Link from "next/link";
import { Suspense } from "react";
import { ReviewFormSkeleton } from "@/components/loading/skeletons";
import { ReviewForm } from "@/components/reviews/ReviewForm";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { REVIEW_COPY as T } from "@/constants/reviews";
import { formatListingPrice } from "@/lib/format";
import { getReviewableDeal } from "@/lib/reviews/queries";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Leave a review" };

// Leave a review: Figma M5 (mobile) + D5 (desktop, same content centered).
// Header: close (x) · "Leave a review" (H3). Deal card: surface, radius 12, padding 12, gap 12 (56 thumb).
export default function LeaveReviewPage({ searchParams }: PageProps<"/reviews/new">) {
  return (
    <Suspense fallback={<ReviewFormSkeleton />}>
      <LeaveReview searchParams={searchParams} />
    </Suspense>
  );
}

async function LeaveReview({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const raw = (await searchParams).listing;
  const listingId = Array.isArray(raw) ? raw[0] : raw;
  const user = await requireUser(`/reviews/new?listing=${encodeURIComponent(listingId ?? "")}`);
  const deal = listingId ? await getReviewableDeal(listingId, user.id) : null;

  const done = (text: string) => (
    <div className="flex flex-col items-center gap-4 px-4 pt-20 text-center">
      <p className="type-body-m text-muted">{text}</p>
      <Link href="/chat" className={buttonStyles({ type: "secondary", size: "m" })}>
        {T.backToChat}
      </Link>
    </div>
  );

  return (
    <>
      <header className="flex h-14 items-center gap-1 pr-4 pl-1 lg:hidden">
        <Link href="/chat" className="flex size-11 items-center justify-center text-ink">
          <Icon name="x" label="Close" />
        </Link>
        <p className="type-h3 text-ink-strong" aria-hidden="true">{T.title}</p>
      </header>

      <div className="mx-auto w-full max-w-[560px] px-4 pt-2 pb-8 lg:pt-12 lg:pb-24">
        <h1 className="type-h1 mb-8 text-ink-strong max-lg:sr-only">{T.title}</h1>
        {!deal ? (
          done(T.notAllowed)
        ) : deal.alreadyReviewed ? (
          done(T.already)
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3 rounded-md bg-surface p-3">
              {deal.thumbUrl ? <img src={deal.thumbUrl} alt="" className="size-14 shrink-0 rounded-sm object-cover" /> : <span className="size-14 shrink-0 rounded-sm bg-card" />}
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="type-label-m truncate text-ink-strong">{deal.title}</span>
                <span className="type-body-s text-muted">
                  {deal.role === "buyer" ? T.boughtFrom(formatListingPrice(deal.price), deal.other.name) : T.soldTo(formatListingPrice(deal.price), deal.other.name)}
                </span>
                {deal.soldAt && (
                  <span className="type-body-s flex items-center gap-1 text-brand">
                    <Icon name="verified" size={14} />
                    {T.completed(deal.soldAt.toLocaleDateString("en-US", { month: "short", day: "numeric" }))}
                  </span>
                )}
              </div>
            </div>
            <ReviewForm listingId={deal.listingId} other={{ name: deal.other.name, avatarUrl: deal.other.avatarUrl }} />
          </div>
        )}
      </div>
    </>
  );
}
