"use client";

/* eslint-disable @next/next/no-img-element -- Naver static map images (referer-checked URL, already sized) */
import { useState } from "react";
import { buttonStyles } from "@/components/ui/Button";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { MAP_CONFIG, MAP_COPY } from "@/constants/maps";
import { naverMapLink, staticMapUrl } from "@/lib/maps/public";

// Figma M2 / D2 "meet" card: map preview 72×56 (mobile) / 120×80 (desktop), radius 8 / 12, then chevron-right.
// Tapping it opens a bigger static map with "Open in Naver Map". Static images, so the listing page loads no map script.
type Props = { lat: number; lng: number; place: string };

export function MeetMapPreview({ lat, lng, place }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="flex shrink-0 items-center gap-2" aria-label={MAP_COPY.mapLabel(place)}>
        <img
          src={staticMapUrl({ lat, lng, width: 120, height: 80, level: MAP_CONFIG.placeLevel - 1 })}
          alt=""
          loading="lazy"
          className="h-14 w-[72px] rounded-sm bg-brand-soft object-cover lg:h-20 lg:w-[120px] lg:rounded-md"
        />
        <Icon name="chevron-right" size={20} className="text-muted" />
      </button>
      <ResponsiveDialog open={open} onClose={() => setOpen(false)} title={place}>
        <div className="flex flex-col gap-4">
          {open && (
            <img
              src={staticMapUrl({ lat, lng, width: 640, height: 400, level: MAP_CONFIG.placeLevel })}
              alt={MAP_COPY.mapLabel(place)}
              className="aspect-[8/5] w-full rounded-md bg-brand-soft object-cover"
            />
          )}
          <a href={naverMapLink(place)} target="_blank" rel="noopener noreferrer" className={buttonStyles({ type: "secondary", fullWidth: true })}>
            {MAP_COPY.openInNaver}
          </a>
        </div>
      </ResponsiveDialog>
    </>
  );
}
