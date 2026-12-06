"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { LISTING_COPY, PHOTO_VIEWER_COPY } from "@/constants/listings";
import { cn } from "@/lib/cn";
import { PhotoViewer } from "./PhotoViewer";

// Figma M2 "gallery" (390×400, swipeable, round 40px buttons, "1 / 5" counter)
// and D2 "gallery" (664×560 photo radius 16 + 154×116 thumbnails, gap 16, selected = brand border).
// Tapping a photo opens the full-screen PhotoViewer (zoom, swipe) at that photo.
const roundButton = "flex size-10 items-center justify-center rounded-full bg-card text-ink shadow-sm dark:shadow-none dark:ring-1 dark:ring-line";

function SharePhotoButton() {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }
  return (
    <button type="button" onClick={share} className={roundButton}>
      <Icon name={copied ? "check" : "share"} size={20} label={copied ? "Link copied" : "Share"} />
    </button>
  );
}

function Counter({ index, total }: { index: number; total: number }) {
  if (total < 2) return null;
  return (
    <span className="type-body-s absolute right-3 bottom-3 rounded-pill bg-scrim/55 px-2.5 py-1 text-inv-ink">
      {index + 1} / {total}
    </span>
  );
}

function NoPhoto({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center bg-surface text-muted", className)}>
      <Icon name="image" size={32} />
    </div>
  );
}

/** `saveButton`: the round heart, shown next to Share on the photo. */
export function ListingGallery({ photos, title, saveButton }: { photos: string[]; title: string; saveButton?: React.ReactNode }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [viewerAt, setViewerAt] = useState<number | null>(null);
  const closeViewer = useCallback(() => setViewerAt(null), []);

  function back() {
    if (window.history.length > 1) router.back();
    else router.push("/");
  }

  // Mobile: native horizontal swipe with scroll-snap; the counter follows the scroll position.
  function onScroll(e: React.UIEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  return (
    <>
      {/* Mobile (M2) */}
      <div className="relative h-[400px] lg:hidden">
        {photos.length > 0 ? (
          <div onScroll={onScroll} className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto">
            {photos.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setViewerAt(i)}
                aria-label={PHOTO_VIEWER_COPY.open(i + 1)}
                className="relative h-full w-full shrink-0 snap-center"
              >
                <Image unoptimized src={src} alt={LISTING_COPY.photoAlt(title, i + 1, photos.length)} fill sizes="100vw" preload={i === 0} loading={i === 0 ? "eager" : "lazy"} className="object-cover" />
              </button>
            ))}
          </div>
        ) : (
          <NoPhoto className="h-full" />
        )}
        <div className="absolute inset-x-4 top-3 flex items-center gap-2">
          <button type="button" onClick={back} className={roundButton}>
            <Icon name="chevron-left" size={20} label="Back" />
          </button>
          <span className="flex-1" />
          <SharePhotoButton />
          {saveButton}
        </div>
        <Counter index={index} total={photos.length} />
      </div>

      {/* Desktop (D2) */}
      <div className="hidden flex-col gap-4 lg:flex">
        <div className="relative aspect-[664/560] overflow-hidden rounded-[16px]">
          {photos.length > 0 ? (
            <button
              type="button"
              onClick={() => setViewerAt(index)}
              aria-label={PHOTO_VIEWER_COPY.open(index + 1)}
              className="absolute inset-0 cursor-zoom-in"
            >
              <Image unoptimized src={photos[index]} alt={LISTING_COPY.photoAlt(title, index + 1, photos.length)} fill sizes="664px" preload className="object-cover" />
            </button>
          ) : (
            <NoPhoto className="h-full" />
          )}
          <div className="absolute top-4 right-4 flex gap-2">
            <SharePhotoButton />
            {saveButton}
          </div>
          <Counter index={index} total={photos.length} />
        </div>
        {photos.length > 1 && (
          <div className="flex gap-4">
            {photos.map((src, i) => (
              <button
                key={src + i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Photo ${i + 1}`}
                aria-current={i === index}
                className={cn("relative aspect-[154/116] w-[154px] overflow-hidden rounded-md border-2", i === index ? "border-brand" : "border-transparent")}
              >
                <Image unoptimized src={src} alt="" fill sizes="154px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {viewerAt !== null && <PhotoViewer photos={photos} title={title} start={viewerAt} onClose={closeViewer} />}
    </>
  );
}
