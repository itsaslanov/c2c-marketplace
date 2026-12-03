"use client";

import { useEffect, useRef, useState } from "react";
import { NaverMap } from "@/components/maps/NaverMap";
import { Icon } from "@/components/ui/Icon";
import { LISTING_COPY as T, LISTING_LIMITS } from "@/constants/listings";
import { MAP_CONFIG, MAP_COPY } from "@/constants/maps";
import { cn } from "@/lib/cn";
import { locateArea, searchMeetPlaces } from "@/lib/maps/actions";
import type { Place } from "@/lib/maps/naver";
import { GEOLOCATION_ENABLED, getBrowserPosition } from "@/lib/maps/public";

// Figma M4 / D4 "meet spot": search field (52 / 48, icon search, "Search a station or neighborhood") · map (168 / 240,
// radius 12, pin + place label pill) · "Use my current location" (pin + Label/S brand) · privacy note (in the form).
// Picking a search result stores its name + coordinates (a public place). Typing your own text clears the coordinates.
// "Use my current location" only fills city + district (coordinates are never stored, decided).
// Without Naver keys: a plain text field, as before.

type Props = {
  initial: { meetSpot: string; lat: number | null; lng: number | null };
  /** Naver map + reverse geocoding available (keys set). */
  mapOn: boolean;
  /** Place search available. */
  searchOn: boolean;
  fieldClass: string;
  error?: string;
  /** A picked place or the current location matched one of our areas: fill the city / district selects. */
  onArea: (city: string, district: string | null) => void;
  /** The area of the picked place (it decides the listing's area on save), or null when no place is picked. */
  onPlaceArea: (area: { city: string; district: string | null } | null) => void;
};

export function MeetSpotPicker({ initial, mapOn, searchOn, fieldClass, error, onArea, onPlaceArea }: Props) {
  const [text, setText] = useState(initial.meetSpot);
  const [place, setPlace] = useState<{ lat: number; lng: number } | null>(initial.lat !== null && initial.lng !== null ? { lat: initial.lat, lng: initial.lng } : null);
  const [results, setResults] = useState<Place[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [note, setNote] = useState<string>();
  const [locating, setLocating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef(""); // ignore answers to queries the user has already typed past
  useEffect(() => () => clearTimeout(timer.current), []);

  /** Typing: own text clears the map position; searches (debounced) when place search is on. */
  function onType(value: string) {
    setText(value);
    setPlace(null);
    onPlaceArea(null);
    setNote(undefined);
    clearTimeout(timer.current);
    const q = value.trim();
    latest.current = q;
    if (!searchOn || q.length < MAP_CONFIG.queryMin) {
      setResults(null);
      setSearching(false);
      return;
    }
    timer.current = setTimeout(async () => {
      setSearching(true);
      const res = await searchMeetPlaces(q).catch(() => null);
      if (latest.current !== q) return;
      setSearching(false);
      if (res?.ok) setResults(res.places);
      else {
        setResults(null);
        setNote(res?.error ?? MAP_COPY.errors.search);
      }
    }, 350);
  }

  function pick(p: Place) {
    clearTimeout(timer.current);
    latest.current = "";
    setText(p.name.slice(0, LISTING_LIMITS.meetSpotMax));
    setPlace({ lat: p.lat, lng: p.lng });
    setResults(null);
    setNote(undefined);
    if (p.city) onArea(p.city, p.district);
    onPlaceArea(p.city ? { city: p.city, district: p.district } : null);
  }

  async function useLocation() {
    setLocating(true);
    setNote(undefined);
    try {
      const pos = await getBrowserPosition();
      const res = await locateArea(pos.lat, pos.lng);
      if (res.ok) onArea(res.city, res.district);
      else setNote(res.error);
    } catch (e) {
      setNote(e instanceof Error && e.message === "denied" ? MAP_COPY.errors.denied : MAP_COPY.errors.unavailable);
    } finally {
      setLocating(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="meetSpot" className="type-label-s text-ink-strong">
        {T.meetSpot}
      </label>
      <div className="relative">
        <div className={cn(fieldClass, "flex items-center gap-2 focus-within:border-ink-strong", error ? "border-danger" : "border-line")}>
          <Icon name="search" size={20} className="text-muted" />
          <input
            id="meetSpot"
            name="meetSpot"
            value={text}
            onChange={(e) => onType(e.target.value)}
            maxLength={LISTING_LIMITS.meetSpotMax}
            placeholder={T.meetSpotPlaceholder}
            autoComplete="off"
            role={searchOn ? "combobox" : undefined}
            aria-expanded={searchOn ? results !== null && results.length > 0 : undefined}
            aria-controls={searchOn ? "meet-results" : undefined}
            className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
          />
          {place && (
            <button
              type="button"
              onClick={() => {
                setText("");
                setPlace(null);
                onPlaceArea(null);
              }}
              className="-mr-2 rounded-full p-1.5 text-muted hover:text-ink"
            >
              <Icon name="x" size={18} label={MAP_COPY.clear} />
            </button>
          )}
        </div>
        {searchOn && (results !== null || searching) && (
          <ul id="meet-results" role="listbox" className="absolute inset-x-0 top-full z-20 mt-1 flex flex-col rounded-md border border-line bg-card py-1">
            {searching && results === null && <li className="type-body-s px-4 py-3 text-muted">{MAP_COPY.searching}</li>}
            {results?.length === 0 && <li className="type-body-s px-4 py-3 text-muted">{MAP_COPY.noResults}</li>}
            {results?.map((p) => (
              <li key={`${p.name}-${p.lat}-${p.lng}`} role="option" aria-selected={false}>
                <button type="button" onClick={() => pick(p)} className="flex w-full items-start gap-2.5 px-4 py-2.5 text-left hover:bg-surface">
                  <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-muted" />
                  <span className="flex min-w-0 flex-col">
                    <span className="type-label-m truncate text-ink-strong">{p.name}</span>
                    {p.address && <span className="type-body-s truncate text-muted">{p.address}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {error && <p className="type-body-s text-danger">{error}</p>}

      {/* Coordinates only for a place picked from search (validated again on the server). */}
      <input type="hidden" name="meetLat" value={place?.lat ?? ""} />
      <input type="hidden" name="meetLng" value={place?.lng ?? ""} />

      {mapOn && place && (
        <div className="relative">
          <NaverMap center={place} pin label={MAP_COPY.mapLabel(text)} className="h-[168px] lg:h-60" />
          <span className="type-label-s pointer-events-none absolute top-3 left-3 flex max-w-[calc(100%-24px)] items-center gap-1.5 rounded-pill bg-card px-2.5 py-1.5 text-ink-strong">
            <Icon name="pin" size={14} />
            <span className="truncate">{text}</span>
          </span>
        </div>
      )}

      {mapOn && GEOLOCATION_ENABLED && (
        <button type="button" disabled={locating} onClick={useLocation} className="type-label-s flex h-11 items-center gap-1.5 self-start text-brand hover:underline disabled:opacity-60">
          <Icon name="pin" size={16} />
          {locating ? MAP_COPY.locating : MAP_COPY.useLocation}
        </button>
      )}
      {note && <p className="type-body-s text-muted">{note}</p>}
    </div>
  );
}
