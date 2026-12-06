"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { areaFilterLabel } from "@/constants/areas";
import { cn } from "@/lib/cn";
import { feedHref, type FeedFilters } from "@/lib/listings/filters";
import { AreaPicker } from "./AreaPicker";

// Opens the area picker (M37) and applies the choice to the URL (home feed or search).
// variant "row"   (M1 home): pin + Label/S + chevron-down, gap 6.
// variant "field" (D1 / D26 sidebar "Location"): 44 high, radius 8, border line, pin + Body/M + chevron.
export function LocationButton({
  filters,
  basePath = "/",
  variant,
  loggedIn,
}: {
  filters: FeedFilters;
  basePath?: string;
  variant: "row" | "field";
  loggedIn: boolean;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const label = areaFilterLabel(filters.city, filters.district);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex items-center text-ink",
          variant === "row" ? "gap-1.5 self-start" : "h-11 w-full gap-2 rounded-sm border border-line bg-card px-3 hover:border-ink-strong",
        )}
      >
        <Icon name="pin" size={variant === "row" ? 16 : 18} />
        <span className={cn("truncate text-left", variant === "row" ? "type-label-s" : "type-body-m flex-1")}>{label}</span>
        <Icon name="chevron-down" size={variant === "row" ? 16 : 18} />
      </button>
      <AreaPicker
        open={open}
        onClose={() => setOpen(false)}
        city={filters.city}
        district={filters.district}
        loggedIn={loggedIn}
        onSelect={(city, district) => router.push(feedHref({ ...filters, city, district }, basePath), { scroll: false })}
      />
    </>
  );
}
