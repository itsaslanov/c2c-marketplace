import { Suspense } from "react";
import { DesktopPageHead } from "@/components/home/DesktopPageHead";
import { HomeFeed, HomeFeedSkeleton } from "@/components/home/HomeFeed";
import { MobileHomeHeader } from "@/components/home/MobileHomeHeader";

// Home: Figma M1 (mobile) + D1 (desktop).
// The header parts are static; the feed depends on URL filters, so it streams in behind <Suspense>.
export default function HomePage({ searchParams }: PageProps<"/">) {
  return (
    <>
      <MobileHomeHeader />
      <DesktopPageHead />
      <Suspense fallback={<HomeFeedSkeleton />}>
        <HomeFeed searchParams={searchParams} />
      </Suspense>
    </>
  );
}
