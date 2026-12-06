"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { AREA_COPY as T, CITIES, getCity } from "@/constants/areas";
import { MAP_COPY } from "@/constants/maps";
import { cn } from "@/lib/cn";
import { locateArea } from "@/lib/maps/actions";
import { GEOLOCATION_ENABLED, NAVER_MAP_KEY_ID, getBrowserPosition } from "@/lib/maps/public";

// Figma M37 · Area picker sheet (modal on desktop): padding 24/24/32/24, gap 14.
// Step 1: "All of Korea" + cities. Step 2 (head: back + city name H2): search field (44, surface, radius 12),
// "All of <city>" + districts. Rows: padding 14/0, gap 10, bottom border; selected = Label/M ink-strong + check.
// "Use my current location" (pin + Label/M brand, above the list): browser GPS once → city + district via Naver reverse
// geocoding; the coordinates are never stored (decided). Shown only when Naver Maps is set up.
// Guests who tap it go to /login first (the lookup spends our Naver quota); picking from the list stays open to everyone.
type Props = {
  open: boolean;
  onClose: () => void;
  city?: string;
  district?: string;
  onSelect: (city?: string, district?: string) => void;
  loggedIn: boolean;
};

function Row({ label, selected, onClick, chevron }: { label: string; selected?: boolean; onClick: () => void; chevron?: boolean }) {
  return (
    <li className="border-b border-line">
      <button type="button" onClick={onClick} className="flex w-full items-center gap-2.5 py-3.5 text-left">
        <span className={cn("flex-1", selected ? "type-label-m text-ink-strong" : "type-body-m text-ink")}>{label}</span>
        {selected && <Icon name="check" size={20} className="text-brand" />}
        {chevron && <Icon name="chevron-right" size={20} className="text-muted" />}
      </button>
    </li>
  );
}

export function AreaPicker({ open, onClose, city, district, onSelect, loggedIn }: Props) {
  const router = useRouter();
  // Which city's districts are shown (step 2); null = city list (step 1).
  const [browsing, setBrowsing] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState<string>();
  const current = getCity(browsing);

  const close = () => {
    setBrowsing(null);
    setQuery("");
    setLocateError(undefined);
    onClose();
  };
  const choose = (c?: string, d?: string) => {
    onSelect(c, d);
    close();
  };

  async function useLocation() {
    if (!loggedIn) {
      close(); // don't leave the sheet open on the page we leave
      router.push(`/login?next=${encodeURIComponent(window.location.pathname + window.location.search)}`);
      return;
    }
    setLocating(true);
    setLocateError(undefined);
    try {
      const pos = await getBrowserPosition();
      const res = await locateArea(pos.lat, pos.lng);
      if (res.ok) choose(res.city, res.district ?? undefined);
      else setLocateError(res.error);
    } catch (e) {
      setLocateError(e instanceof Error && e.message === "denied" ? MAP_COPY.errors.denied : MAP_COPY.errors.unavailable);
    } finally {
      setLocating(false);
    }
  }

  const locationButton = NAVER_MAP_KEY_ID && GEOLOCATION_ENABLED ? (
    <div className="flex flex-col gap-1">
      <button type="button" disabled={locating} onClick={useLocation} className="type-label-m flex items-center gap-2 self-start py-1 text-brand hover:underline disabled:opacity-60">
        <Icon name="pin" size={18} />
        {locating ? MAP_COPY.locating : MAP_COPY.useLocation}
      </button>
      {locateError && <p className="type-body-s text-muted">{locateError}</p>}
    </div>
  ) : null;

  const districts = (current?.districts ?? []).filter((d) => d.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <ResponsiveDialog open={open} onClose={close} title={current ? current.label : T.title}>
      {current ? (
        <div className="flex flex-col gap-3.5">
          <button type="button" onClick={() => setBrowsing(null)} className="type-label-m -mt-2 flex items-center gap-1 self-start text-muted hover:text-ink">
            <Icon name="chevron-left" size={18} />
            {T.back}
          </button>
          <label className="flex h-11 items-center gap-2 rounded-md bg-surface px-3.5 text-muted">
            <Icon name="search" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={T.searchDistrict}
              className="type-body-m h-full min-w-0 flex-1 bg-transparent text-ink-strong outline-none placeholder:text-muted"
            />
          </label>
          {locationButton}
          <ul className="max-h-[50vh] overflow-y-auto">
            {!query && <Row label={T.allOf(current.label)} selected={city === current.slug && !district} onClick={() => choose(current.slug)} />}
            {districts.map((d) => (
              <Row key={d} label={d} selected={city === current.slug && district === d} onClick={() => choose(current.slug, d)} />
            ))}
            {districts.length === 0 && <li className="type-body-s py-4 text-muted">{T.noMatch}</li>}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col gap-3.5">
          {locationButton}
          <ul className="max-h-[60vh] overflow-y-auto">
            <Row label={T.allOfKorea} selected={!city} onClick={() => choose()} />
            {CITIES.map((c) => (
              <Row
                key={c.slug}
                label={c.label}
                selected={city === c.slug && c.districts.length === 0}
                chevron={c.districts.length > 0}
                onClick={() => (c.districts.length > 0 ? setBrowsing(c.slug) : choose(c.slug))}
              />
            ))}
          </ul>
        </div>
      )}
    </ResponsiveDialog>
  );
}
