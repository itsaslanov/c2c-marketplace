"use client";

import { useState, useTransition } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { RATING_LABELS, REVIEW_COPY as T, REVIEW_LIMITS, REVIEW_TAGS, type ReviewTag } from "@/constants/reviews";
import { cn } from "@/lib/cn";
import { submitReview } from "@/lib/reviews/actions";

// Figma M5 · rating block (centered, gap 16): avatar 64 · "How was your deal with <name>?" (H2) · 5 stars (gap 12) ·
// label (Label/M brand) · divider · "What went well?" chips (Pick any) · "Write a review" textarea (120, radius 8,
// "86 / 300") · public note (shield-check, Body/S muted) · submit bar (Primary L).
type Props = { listingId: string; other: { name: string; avatarUrl: string | null } };

export function ReviewForm({ listingId, other }: Props) {
  const [rating, setRating] = useState(0);
  const [tags, setTags] = useState<ReviewTag[]>([]);
  const [body, setBody] = useState("");
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  const toggle = (t: ReviewTag) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return setError(T.pickStars);
    startTransition(async () => {
      setError(undefined);
      const res = await submitReview({ listingId, rating, tags, body }).catch(() => ({ ok: false as const, error: "Something went wrong. Try again." }));
      if (res && !res.ok) setError(res.error); // success redirects to the profile's Reviews tab
    });
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-4 pt-2 text-center">
        <Avatar size={72} src={other.avatarUrl} />
        <h2 className="type-h2 text-ink-strong">{T.howWas(other.name)}</h2>
        <div className="flex gap-3" role="radiogroup" aria-label={T.howWas(other.name)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} type="button" role="radio" aria-checked={rating === n} aria-label={T.stars(n)} onClick={() => setRating(n)} className="p-0.5">
              <Icon name="star" size={36} filled={n <= rating} className={n <= rating ? "text-star" : "text-line"} />
            </button>
          ))}
        </div>
        <span className="type-label-m min-h-5 text-brand">{RATING_LABELS[rating]}</span>
      </div>

      <hr className="border-line" />

      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <span className="type-label-m text-ink-strong">{T.wentWell}</span>
          <span className="type-body-s text-muted">{T.pickAny}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {REVIEW_TAGS.map((t) => (
            <Chip key={t.slug} selected={tags.includes(t.slug)} onClick={() => toggle(t.slug)}>
              {t.label}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between">
          <label htmlFor="review-body" className="type-label-m text-ink-strong">
            {T.write}
          </label>
          <span className="type-body-s text-muted">{T.optional}</span>
        </div>
        <div className="flex h-[120px] flex-col justify-between rounded-sm border border-line bg-card px-4 pt-3.5 pb-3 focus-within:border-ink-strong">
          <textarea
            id="review-body"
            value={body}
            maxLength={REVIEW_LIMITS.bodyMax}
            onChange={(e) => setBody(e.target.value)}
            placeholder={T.placeholder}
            className="type-body-m min-h-0 flex-1 resize-none bg-transparent text-ink outline-none placeholder:text-muted"
          />
          <span className="type-body-s self-end text-muted">
            {body.length} / {REVIEW_LIMITS.bodyMax}
          </span>
        </div>
        <p className="type-body-s flex items-center gap-2 text-muted">
          <Icon name="shield-check" size={16} />
          {T.publicNote(other.name)}
        </p>
      </div>

      {error && <p className="type-body-s text-danger">{error}</p>}

      {/* Submit bar: fixed at the bottom on mobile (M5), inline on desktop. */}
      <div className="h-20 lg:hidden" />
      <div className={cn("fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card px-4 pt-3 pb-[max(28px,env(safe-area-inset-bottom))]", "lg:static lg:border-0 lg:bg-transparent lg:p-0")}>
        <Button type="submit" fullWidth disabled={pending}>
          {pending ? T.submitting : T.submit}
        </Button>
      </div>
    </form>
  );
}
