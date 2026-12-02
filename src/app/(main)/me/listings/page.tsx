import { isKakaoVerified } from "@/lib/account/kakao";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { MyListingsSkeleton } from "@/components/loading/skeletons";
import { MyListingRow } from "@/components/me/MyListingRow";
import { ProfileSummary } from "@/components/me/ProfileSummary";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Tab, Tabs } from "@/components/ui/Tabs";
import { MY_LISTINGS_COPY as T } from "@/constants/listings";
import { MY_LISTING_TABS, getMyListingCounts, getMyListings, parseMyListingTab } from "@/lib/listings/mine";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { getRatingSummary } from "@/lib/reviews/queries";
import { avatarUrl } from "@/lib/storage";

export const metadata = { title: "My listings" };

// My listings: Figma M25 (mobile) + D22 (desktop).
// Mobile: header "Me" (H1 + bell) · profile + shortcuts · "My listings" (H3) + "+ Sell an item" · tabs · rows.
// Desktop: 320 profile card + listings card (padding 32, radius 20, gap 20: H1 + Sell button, tabs, rows).
export default function MyListingsPage({ searchParams }: PageProps<"/me/listings">) {
  return (
    <Suspense fallback={<MyListingsSkeleton />}>
      <MyListings searchParams={searchParams} />
    </Suspense>
  );
}

async function MyListings({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireUser("/me/listings");
  const tab = parseMyListingTab((await searchParams).tab);
  await connection(); // "2h" times use the current time

  const [counts, listings, profile, rating, verified] = await Promise.all([
    getMyListingCounts(user.id),
    getMyListings(user.id, tab, new Date()),
    prisma.user.findUnique({ where: { id: user.id }, select: { name: true, image: true } }),
    getRatingSummary(user.id),
    isKakaoVerified(user.id),
  ]);

  return (
    <>
      {/* M25 header: "Me" (H1) + bell */}
      <header className="flex items-center justify-between px-6 pt-3 pb-2 lg:hidden">
        <h1 className="type-h1 text-ink-strong">{T.pageTitle}</h1>
        <Link href="/me/notifications" className="-mr-2.5 flex size-11 items-center justify-center text-ink">
          <Icon name="bell" label="Notifications" />
        </Link>
      </header>

      <div className="flex flex-col gap-5 px-6 pt-3 pb-3 lg:page-container lg:flex-row lg:items-start lg:gap-8 lg:pt-10 lg:pb-24">
        <ProfileSummary userId={user.id} name={profile?.name ?? ""} image={avatarUrl(profile?.image)} verified={verified} soldCount={counts.sold} rating={rating} className="lg:w-80 lg:shrink-0" />

        <section className="flex min-w-0 flex-1 flex-col gap-5 lg:rounded-lg lg:border lg:border-line lg:bg-card lg:p-8">
          <div className="flex items-center justify-between">
            <h2 className="type-h3 text-ink-strong lg:type-h1">{T.title}</h2>
            <Link href="/listings/new" className="type-label-m text-brand lg:hidden">
              {T.sellLink}
            </Link>
            {/* D22 button. The wrapper hides it on mobile: `hidden` on the button itself loses to its inline-flex. */}
            <div className="hidden lg:block">
              <Link href="/listings/new" className={buttonStyles({ size: "m", className: "w-[120px]" })}>
                {T.sell}
              </Link>
            </div>
          </div>

          <Tabs>
            {MY_LISTING_TABS.map((t) => (
              <Tab key={t} href={t === "active" ? "/me/listings" : `/me/listings?tab=${t}`} selected={t === tab} count={counts[t]}>
                {T.tabs[t]}
              </Tab>
            ))}
          </Tabs>

          {listings.length > 0 ? (
            <ul className="flex flex-col">
              {listings.map((l) => (
                <MyListingRow key={l.id} listing={l} />
              ))}
            </ul>
          ) : (
            <p className="type-body-m py-10 text-center text-muted">{T.empty[tab]}</p>
          )}
        </section>
      </div>
    </>
  );
}
