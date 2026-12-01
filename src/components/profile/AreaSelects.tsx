"use client";

import { Icon } from "@/components/ui/Icon";
import { CITIES, getCity } from "@/constants/areas";
import { PROFILE_COPY as T } from "@/constants/profile";
import { cn } from "@/lib/cn";

// City/province → district (areas from Figma M37). Controlled; fields 52 high, radius 12 (M16 inputs).
const selectClass =
  "type-body-m h-[52px] w-full appearance-none rounded-md border bg-card pr-10 pl-4 text-ink-strong outline-none focus:border-ink-strong";

type Props = {
  city: string;
  district: string;
  onChange: (city: string, district: string) => void;
  errors?: { city?: string; district?: string };
  /** Submit with the form (onboarding) or not (settings dialog handles it). */
  names?: boolean;
};

function Select({ id, name, label, value, onChange, error, children }: { id: string; name?: string; label: string; value: string; onChange: (v: string) => void; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="type-label-s text-ink-strong">
        {label}
      </label>
      <div className="relative">
        <select id={id} name={name} value={value} onChange={(e) => onChange(e.target.value)} className={cn(selectClass, error ? "border-danger" : "border-line")}>
          {children}
        </select>
        <Icon name="chevron-down" size={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink" />
      </div>
      {error && <p className="type-body-s text-danger">{error}</p>}
    </div>
  );
}

export function AreaSelects({ city, district, onChange, errors, names }: Props) {
  const districts = getCity(city)?.districts ?? [];
  return (
    <>
      <Select id="area-city" name={names ? "city" : undefined} label={T.city} value={city} onChange={(c) => onChange(c, "")} error={errors?.city}>
        <option value="" disabled>
          {T.choose}
        </option>
        {CITIES.map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.label}
          </option>
        ))}
      </Select>
      {districts.length > 0 && (
        <Select id="area-district" name={names ? "district" : undefined} label={T.district} value={district} onChange={(d) => onChange(city, d)} error={errors?.district}>
          <option value="" disabled>
            {T.choose}
          </option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </Select>
      )}
    </>
  );
}
