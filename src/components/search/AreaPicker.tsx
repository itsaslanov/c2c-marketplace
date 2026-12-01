"use client";

import { useState } from "react";
import { ResponsiveDialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { AREA_COPY as T, CITIES, getCity } from "@/constants/areas";
import { cn } from "@/lib/cn";

// Figma M37 · Area picker sheet (modal on desktop): padding 24/24/32/24, gap 14.
// Step 1: "All of Korea" + cities. Step 2 (head: back + city name H2): search field (44, surface, radius 12),
// "All of <city>" + districts. Rows: padding 14/0, gap 10, bottom border; selected = Label/M ink-strong + check.
// TODO(location): "Use my current location" once GPS/location rules are decided (CLAUDE.md).
type Props = {
  open: boolean;
  onClose: () => void;
  city?: string;
  district?: string;
  onSelect: (city?: string, district?: string) => void;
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

export function AreaPicker({ open, onClose, city, district, onSelect }: Props) {
  // Which city's districts are shown (step 2); null = city list (step 1).
  const [browsing, setBrowsing] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const current = getCity(browsing);

  const close = () => {
    setBrowsing(null);
    setQuery("");
    onClose();
  };
  const choose = (c?: string, d?: string) => {
    onSelect(c, d);
    close();
  };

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
          <ul className="max-h-[50vh] overflow-y-auto">
            {!query && <Row label={T.allOf(current.label)} selected={city === current.slug && !district} onClick={() => choose(current.slug)} />}
            {districts.map((d) => (
              <Row key={d} label={d} selected={city === current.slug && district === d} onClick={() => choose(current.slug, d)} />
            ))}
            {districts.length === 0 && <li className="type-body-s py-4 text-muted">{T.noMatch}</li>}
          </ul>
        </div>
      ) : (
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
      )}
    </ResponsiveDialog>
  );
}
