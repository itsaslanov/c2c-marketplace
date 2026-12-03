"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { MeetSpotPicker } from "./MeetSpotPicker";
import { PhotoPicker, type PhotoItem } from "./PhotoPicker";
import { Switch } from "@/components/ui/Switch";
import { CITIES, areaLabel, getCity } from "@/constants/areas";
import { CATEGORIES } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { LISTING_COPY as T, LISTING_LIMITS } from "@/constants/listings";
import { cn } from "@/lib/cn";
import { createListing, updateListing } from "@/lib/listings/actions";
import type { ListingField, ListingFormState } from "@/lib/listings/listing-input";

// Sell form, Figma M4 (mobile) + D4 (desktop). Also the edit form (M28 / D25) when given a listingId.
// Fields (M4/D4): label Label/S ink-strong, gap 8 · field 52 (mobile) / 48 (desktop), radius 8, padding 0/16.
const fieldClass =
  "type-body-m h-[52px] w-full rounded-sm border bg-card px-4 text-ink-strong outline-none transition placeholder:text-muted focus:border-ink-strong lg:h-12";

function Field({ label, htmlFor, error, aside, children }: { label: string; htmlFor?: string; error?: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <label htmlFor={htmlFor} className="type-label-s text-ink-strong">
          {label}
        </label>
        {aside}
      </div>
      {children}
      {error && <p className="type-body-s text-danger">{error}</p>}
    </div>
  );
}

// "Accept price offers" row: plain 44-high row on mobile (M4), bordered card with a hint on desktop (D4).
function SwitchRow({ name, label, hint, checked, onChange, disabled }: { name: string; label: string; hint: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) {
  return (
    <label className={cn("flex min-h-11 items-center gap-3 lg:rounded-md lg:border lg:border-line lg:bg-card lg:px-4 lg:py-3.5", disabled && "opacity-50")}>
      <span className="flex flex-1 flex-col gap-0.5">
        <span className="type-body-m text-ink lg:type-label-m lg:text-ink-strong">{label}</span>
        <span className="type-body-s hidden text-muted lg:block">{hint}</span>
      </span>
      <Switch name={name} label={label} checked={checked} onChange={(e) => onChange(e.target.checked)} disabled={disabled} />
    </label>
  );
}

const formatDigits = (value: string) => {
  const digits = value.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "");
  return digits ? Number(digits).toLocaleString("en-US") : "";
};

type ListingFormProps = {
  /** Edit mode: the listing to update. */
  listingId?: string;
  /** Edit mode: current values, same shape as the form fields ("title", "price", "free": "on", …). */
  initial?: Record<string, string>;
  /** Edit mode: photos already on the listing. */
  initialPhotos?: PhotoItem[];
  /** Which Naver features are set up (keys present): map + current location, and place search. */
  maps?: { map: boolean; search: boolean };
};

export function ListingForm({ listingId, initial, initialPhotos = [], maps = { map: false, search: false } }: ListingFormProps) {
  const isEdit = !!listingId;
  const [state, action, pending] = useActionState<ListingFormState, FormData>(
    isEdit ? updateListing.bind(null, listingId) : createListing,
    {},
  );
  const v = state.values ?? initial ?? {};
  const err = (f: ListingField) => state.errors?.[f];

  // Controlled bits (they change other parts of the form). Seeded from the last submit after an error.
  const [free, setFree] = useState(v.free === "on");
  const [negotiable, setNegotiable] = useState(v.negotiable === "on");
  const [price, setPrice] = useState(v.price ?? "");
  const [condition, setCondition] = useState<ConditionLevel | "">((v.condition as ConditionLevel) ?? "");
  const [city, setCity] = useState(v.city ?? "");
  const [district, setDistrict] = useState(v.district ?? "");
  const districts = getCity(city)?.districts ?? [];
  // Area of the meet-up place picked from search: it decides the listing's area on save (server overwrites, decided).
  // A saved listing with coordinates already has its place's area.
  const [placeArea, setPlaceArea] = useState<{ city: string; district: string | null } | null>(
    v.meetLat && v.meetLng && v.city ? { city: v.city, district: v.district || null } : null,
  );
  const placeAreaDiffers = !!placeArea && (placeArea.city !== city || (placeArea.district ?? "") !== district);
  // Photos live here (outside the keyed <form>) so uploads survive a failed submit.
  const [photos, setPhotos] = useState<PhotoItem[]>(initialPhotos);
  const uploading = photos.some((p) => p.status === "uploading");

  const postButton = (
    <Button type="submit" fullWidth disabled={pending || uploading}>
      {pending ? (isEdit ? T.saving : T.posting) : uploading ? T.photoUploading : isEdit ? T.save : T.post}
    </Button>
  );

  return (
    // key: remount with the submitted values after a failed submit (React resets forms after actions).
    <form key={JSON.stringify(v)} action={action} noValidate className="flex flex-col lg:flex-row lg:gap-12">
      {isEdit && <input type="hidden" name="revision" value={v.revision ?? ""} />}
      <div className="flex flex-1 flex-col gap-6 px-4 pt-4 pb-8 lg:p-0">
        {state.message && <StatusBanner tone="suspended" title={state.message} />}

        <Field label={T.photos} aside={<span className="type-body-s text-muted">{T.photosHint}</span>}>
          <PhotoPicker items={photos} setItems={setPhotos} error={err("photos")} />
        </Field>

        <Field label={T.title} htmlFor="title" error={err("title")}>
          <input
            id="title"
            name="title"
            defaultValue={v.title}
            maxLength={LISTING_LIMITS.titleMax}
            placeholder={T.titlePlaceholder}
            className={cn(fieldClass, err("title") ? "border-danger" : "border-line")}
          />
        </Field>

        <div className="flex flex-col gap-6 lg:flex-row lg:gap-4">
          <div className="flex-1">
            <Field label={T.category} htmlFor="category" error={err("category")}>
              <div className="relative">
                <select
                  id="category"
                  name="category"
                  defaultValue={v.category ?? ""}
                  className={cn(fieldClass, "appearance-none pr-10", err("category") ? "border-danger" : "border-line")}
                >
                  <option value="" disabled>
                    {T.categoryPlaceholder}
                  </option>
                  {CATEGORIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <Icon name="chevron-down" size={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink" />
              </div>
            </Field>
          </div>

          <div className="flex-1">
            <Field label={T.price} htmlFor="price" error={err("price")}>
              <div className={cn(fieldClass, "flex items-center gap-2 focus-within:border-ink-strong", err("price") ? "border-danger" : "border-line", free && "opacity-50")}>
                <span className="type-label-m text-muted">₩</span>
                <input
                  id="price"
                  name="price"
                  inputMode="numeric"
                  autoComplete="off"
                  value={free ? "" : price}
                  onChange={(e) => setPrice(formatDigits(e.target.value))}
                  disabled={free}
                  placeholder={free ? "0" : "45,000"}
                  className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted"
                />
              </div>
            </Field>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <SwitchRow name="free" label={T.free} hint={T.freeHint} checked={free} onChange={setFree} />
          <SwitchRow name="negotiable" label={T.negotiable} hint={T.negotiableHint} checked={negotiable && !free} onChange={setNegotiable} disabled={free} />
        </div>

        <Field label={T.condition} error={err("condition")}>
          <input type="hidden" name="condition" value={condition} />
          <div role="radiogroup" aria-label={T.condition} className="flex flex-wrap gap-2">
            {(Object.keys(CONDITIONS) as ConditionLevel[]).map((level) => (
              <Chip key={level} role="radio" aria-checked={condition === level} aria-pressed={undefined} selected={condition === level} onClick={() => setCondition(level)}>
                {CONDITIONS[level].label}
              </Chip>
            ))}
          </div>
          {condition && <p className="type-body-s text-muted">{CONDITIONS[condition].description}</p>}
        </Field>

        <Field label={T.description} htmlFor="description" error={err("description")}>
          <textarea
            id="description"
            name="description"
            defaultValue={v.description}
            maxLength={LISTING_LIMITS.descriptionMax}
            placeholder={T.descriptionPlaceholder}
            className={cn(fieldClass, "h-[120px] resize-y py-3.5 lg:h-[140px]", err("description") ? "border-danger" : "border-line")}
          />
        </Field>
      </div>

      {/* Side column on desktop (440): meet-up card + post buttons. On mobile it continues the form. */}
      <div className="flex flex-col gap-6 px-4 pb-32 lg:w-[440px] lg:shrink-0 lg:p-0">
        <section className="flex flex-col gap-3 lg:rounded-lg lg:border lg:border-line lg:bg-card lg:p-5">
          <div className="flex items-baseline justify-between">
            <h2 className="type-label-s text-ink-strong lg:type-h3">{T.meetSpot}</h2>
            <span className="type-body-s text-muted">{T.meetSpotHint}</span>
          </div>

          <Field label={T.city} htmlFor="city" error={err("city")}>
            <div className="relative">
              <select
                id="city"
                name="city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  setDistrict("");
                }}
                className={cn(fieldClass, "appearance-none pr-10", err("city") ? "border-danger" : "border-line")}
              >
                <option value="" disabled>
                  Choose…
                </option>
                {CITIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.label}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" size={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink" />
            </div>
          </Field>

          {districts.length > 0 && (
            <Field label={T.district} htmlFor="district" error={err("district")}>
              <div className="relative">
                <select
                  id="district"
                  name="district"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className={cn(fieldClass, "appearance-none pr-10", err("district") ? "border-danger" : "border-line")}
                >
                  <option value="" disabled>
                    Choose…
                  </option>
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <Icon name="chevron-down" size={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink" />
              </div>
            </Field>
          )}

          <MeetSpotPicker
            initial={{
              meetSpot: v.meetSpot ?? "",
              lat: v.meetLat ? Number(v.meetLat) : null,
              lng: v.meetLng ? Number(v.meetLng) : null,
            }}
            mapOn={maps.map}
            searchOn={maps.search}
            fieldClass={fieldClass}
            error={err("meetSpot")}
            onArea={(c, d) => {
              setCity(c);
              setDistrict(d ?? "");
            }}
            onPlaceArea={setPlaceArea}
          />

          {placeArea && (
            <p role="status" className={cn("type-body-s flex items-center gap-2", placeAreaDiffers ? "text-ink-strong" : "text-muted")}>
              <Icon name="pin" size={16} className="shrink-0" />
              {(placeAreaDiffers ? T.areaPlaceWins : T.areaFromPlace)(areaLabel(placeArea.city, placeArea.district))}
            </p>
          )}

          <p className="type-body-s text-muted">{T.privacy}</p>
        </section>

        <div className="hidden lg:block">{postButton}</div>
      </div>

      {/* Mobile post bar (M4): fixed, card bg, top border, padding 12/16/28/16. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card px-4 pt-3 pb-[max(28px,env(safe-area-inset-bottom))] lg:hidden">
        {postButton}
      </div>
    </form>
  );
}

// Mobile header (M4 / M28): close (x) · title (H3) · optional "Cancel" (Label/S muted), 56 high.
// The title is visual only: the page head below holds the <h1> (screen-reader-only on mobile).
export function ListingFormMobileHeader({ title, closeHref = "/", cancelHref }: { title: string; closeHref?: string; cancelHref?: string }) {
  return (
    <header className="flex h-14 items-center gap-1 pr-4 pl-1 lg:hidden">
      <Link href={closeHref} className="flex size-11 items-center justify-center rounded-full text-ink">
        <Icon name="x" label="Close" />
      </Link>
      <p className="type-h3 flex-1 text-ink-strong" aria-hidden="true">{title}</p>
      {cancelHref && (
        <Link href={cancelHref} className="type-label-s text-muted">
          {T.cancel}
        </Link>
      )}
    </header>
  );
}
