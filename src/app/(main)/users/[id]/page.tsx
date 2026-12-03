import { isKakaoVerified } from "@/lib/account/kakao";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { SellerProfileSkeleton } from "@/components/loading/skeletons";
import { FeedList } from "@/components/home/FeedList";
import { Avatar } from "@/components/ui/Avatar";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Tab, Tabs } from "@/components/ui/Tabs";
import { getCity } from "@/constants/areas";
import { SELLER_PROFILE_COPY as T } from "@/constants/profile";
import { getFeedPage } from "@/lib/listings/feed";
import { feedQuery, type FeedFilters } from "@/lib/listings/filters";
import { getPublicProfile } from "@/lib/profile/public";
import { getSession } from "@/lib/session";
import { avatarUrl } from "@/lib/storage";
import { ReviewSection } from "@/components/reviews/ReviewSection";
import { Stars } from "@/components/ui/Stars";
import { REVIEW_COPY } from "@/constants/reviews";
import { getReviewSummary, getReviewsFor } from "@/lib/reviews/queries";
import { ProfileBlockToggle } from "@/components/safety/ProfileBlockToggle";
import { ReportLink } from "@/components/safety/SafetyActions";
import { REPORT_COPY } from "@/constants/reports";
import { hasBlocked } from "@/lib/safety/blocks";
import { siteConfig } from "@/config/site";

// Person's name as the title; neutral + noindex when the profile doesn't exist or its owner blocked the viewer.
export async function generateMetadata({ params }: PageProps<"/users/[id]">): Promise<Metadata> {
  const { id } = await params;
  const [profile, session] = await Promise.all([getPublicProfile(id), getSession()]);
  const viewerId = session?.user.id;
  if (!profile || (viewerId && viewerId !== profile.id && (await hasBlocked(profile.id, viewerId)))) {
    return { title: T.notFoundTitle, robots: { index: false, follow: false } };
  }
  const description = T.metaDescription(profile.name, siteConfig.name);
  const url = `/users/${profile.id}`;
  const photo = avatarUrl(profile.image);
  return {
    title: profile.name,
    description,
    alternates: { canonical: url },
    openGraph: { siteName: siteConfig.name, title: profile.name, description, url, type: "profile", images: photo ? [{ url: photo, alt: profile.name }] : undefined },
  };
}

// Seller profile: Figma M13 (mobile) + D12 (desktop).
// Mobile: header (back + "Profile" H3) · seller row (avatar 48, name Label/M, meta Body/S) · tabs · grid.
// Desktop: profile card (360, padding 24, radius 16, gap 24) + listings (H2 "<Name>'s listings", tabs, grid gap 24).
// Kakao verified: verified icon next to the name (M13), "Verified member" in the D12 trust row.
export default function SellerProfilePage({ params, searchParams }: PageProps<"/users/[id]">) {
  return (
    <Suspense fallback={<SellerProfileSkeleton />}>
      <SellerProfile params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function SellerProfile({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const tab = (await searchParams).tab === "reviews" ? "reviews" : "listings";
  await connection(); // "2h" times use the current time

  const [profile, session] = await Promise.all([getPublicProfile(id), getSession()]);
  if (!profile) notFound();
  const viewerId = session?.user.id;
  // They blocked me → profile hidden. I blocked them → profile shows "You blocked…" + Unblock (feed hides their listings).
  const [theyBlockedMe, iBlockedThem] = viewerId && viewerId !== profile.id ? await Promise.all([hasBlocked(profile.id, viewerId), hasBlocked(viewerId, profile.id)]) : [false, false];
  if (theyBlockedMe) notFound();
  const [summary, reviews, verified] = await Promise.all([
    getReviewSummary(profile.id),
    tab === "reviews" ? getReviewsFor(profile.id) : Promise.resolve([]),
    isKakaoVerified(profile.id),
  ]);
  const ratingText = summary.count > 0 ? `★ ${(summary.average ?? 0).toFixed(1)} (${REVIEW_COPY.count(summary.count)})` : undefined;

  const filters: FeedFilters = { seller: profile.id, conditions: [], sort: "newest" };
  const { items, nextCursor } = tab === "listings" ? await getFeedPage(filters, null, new Date(), session?.user.id) : { items: [], nextCursor: null };

  const isMe = session?.user.id === profile.id;
  const firstName = profile.name.split(" ")[0];
  const cityLabel = getCity(profile.city)?.label;
  const since = T.memberSince(profile.createdAt.getFullYear());
  const base = `/users/${profile.id}`;

  return (
    <>
      {/* M13 header: back · "Profile" (H3) */}
      <header className="flex h-14 items-center gap-1 pr-4 pl-1 lg:hidden">
        <Link href="/" className="flex size-11 items-center justify-center text-ink">
          <Icon name="chevron-left" label={T.back} />
        </Link>
        <p className="type-h3 text-ink-strong" aria-hidden="true">{T.title}</p>
      </header>

      <div className="flex flex-col gap-6 px-4 pt-2 pb-8 lg:page-container lg:flex-row lg:items-start lg:gap-12 lg:pt-12 lg:pb-24">
        {/* Profile: row on mobile (M13 "seller"), card on desktop (D12 "profile") */}
        <section className="flex flex-col gap-6 lg:w-[360px] lg:shrink-0 lg:rounded-[16px] lg:border lg:border-line lg:bg-card lg:p-6">
          <div className="flex items-center gap-3 lg:flex-col lg:gap-2 lg:text-center">
            <span className="lg:hidden">
              <Avatar size={48} src={avatarUrl(profile.image)} alt={profile.name} />
            </span>
            <span className="hidden lg:block">
              <Avatar size={72} src={avatarUrl(profile.image)} alt={profile.name} />
            </span>
            <div className="flex min-w-0 flex-col gap-0.5 lg:items-center lg:gap-2">
              <span className="flex min-w-0 items-center gap-1.5">
                <h1 className="type-label-m truncate text-ink-strong lg:type-h3">{profile.name}</h1>
                {verified && <Icon name="verified" size={16} className="shrink-0 text-brand lg:hidden" label={T.verifiedLabel} />}
              </span>
              {/* Mobile meta: "18 sales · Seoul · Member since 2025". Desktop: "Member since 2025 · Seoul". */}
              <p className="type-body-s text-muted lg:hidden">{[ratingText, T.sales(profile.salesCount), cityLabel, since].filter(Boolean).join(" · ")}</p>
              <p className="type-body-s hidden text-muted lg:block">{[since, cityLabel].filter(Boolean).join(" · ")}</p>
            </div>
          </div>

          {/* D12 "trust" row (gap 12): sales (bag + Body/S, gap 6) · 1×16 divider · "Verified member" (shield-check) */}
          <div className="hidden items-center justify-center gap-3 text-ink lg:flex">
            <span className="flex items-center gap-1.5">
              <Icon name="bag" size={18} />
              <span className="type-body-s">{T.sales(profile.salesCount)}</span>
            </span>
            {verified && (
              <>
                <span className="h-4 w-px bg-line" aria-hidden="true" />
                <span className="flex items-center gap-1.5">
                  <Icon name="shield-check" size={18} />
                  <span className="type-body-s">{T.verifiedMember}</span>
                </span>
              </>
            )}
          </div>

          {/* D12 "score": divider, then 4.9 (Display/L) + stars + "23 reviews" */}
          {summary.count > 0 && (
            <div className="hidden items-center gap-3 border-t border-line pt-6 lg:flex">
              <span className="type-display-l text-ink-strong">{(summary.average ?? 0).toFixed(1)}</span>
              <span className="flex flex-col gap-1">
                <Stars rating={summary.average ?? 0} />
                <span className="type-body-s text-muted">{REVIEW_COPY.count(summary.count)}</span>
              </span>
            </div>
          )}

          {isMe && (
            <Link href="/me/settings" className={buttonStyles({ type: "secondary", size: "m", fullWidth: true })}>
              {T.editProfile}
            </Link>
          )}

          {/* M13 / D12 "Report this user" + block (not on your own profile) */}
          {!isMe && (
            <div className="flex flex-col gap-2">
              {iBlockedThem && <p className="type-body-s text-danger">{REPORT_COPY.youBlocked(profile.name)}</p>}
              <ReportLink
                kind="user"
                targetId={profile.id}
                person={{ id: profile.id, name: profile.name, avatarUrl: avatarUrl(profile.image), sub: [since, cityLabel].filter(Boolean).join(" · ") }}
                loggedIn={!!session}
              />
              {session && <ProfileBlockToggle person={{ id: profile.id, name: profile.name }} blocked={iBlockedThem} />}
            </div>
          )}
        </section>

        <section className="flex min-w-0 flex-1 flex-col gap-6">
          <h2 className="type-h2 hidden text-ink-strong lg:block">{T.listingsOf(firstName)}</h2>

          <Tabs className="gap-7">
            <Tab href={base} selected={tab === "listings"} count={profile.listingCount}>
              {T.tabListings}
            </Tab>
            <Tab href={`${base}?tab=reviews`} selected={tab === "reviews"} count={summary.count}>
              {T.tabReviews}
            </Tab>
          </Tabs>

          {tab === "reviews" ? (
            <ReviewSection summary={summary} reviews={reviews} />
          ) : items.length > 0 ? (
            <FeedList key={profile.id} initialItems={items} initialCursor={nextCursor} query={feedQuery(filters)} />
          ) : (
            <p className="type-body-m py-10 text-center text-muted">{T.noListings}</p>
          )}
        </section>
      </div>
    </>
  );
}
