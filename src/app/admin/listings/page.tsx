import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminActionButton } from "@/components/admin/AdminActionButton";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { FilterSelect } from "@/components/admin/FilterSelect";
import { Badge, type BadgeTone } from "@/components/ui/Badge";
import { Condition } from "@/components/ui/Condition";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_COPY as T } from "@/constants/admin";
import { CATEGORIES } from "@/constants/categories";
import { CONDITIONS, type ConditionLevel } from "@/constants/condition";
import { setListingHidden } from "@/lib/admin/actions";
import { getAdminListings, type AdminListingFilters } from "@/lib/admin/queries";
import { cn } from "@/lib/cn";
import { formatListingPrice, formatTimeAgo } from "@/lib/format";
import { publicUrl, thumbKeyFor } from "@/lib/storage";

// A3 · Listings: filters (Status / Category / Condition / Posted) + table. Newest 100 that match.
const COLS = "grid grid-cols-[minmax(0,1fr)_140px_110px_110px_100px_100px_70px_70px_72px] items-center gap-4 px-5 py-3";
const F = T.listingFilters;

const pick = <K extends string>(value: unknown, allowed: readonly K[], fallback: K): K => (allowed.find((a) => a === value) ?? fallback);

export default function AdminListingsPage({ searchParams }: PageProps<"/admin/listings">) {
  return (
    <>
      <AdminHeader title={T.listingsTitle} subtitle={T.listingsIntro} />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-surface" />}>
        <Listings searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function Listings({ searchParams }: { searchParams: PageProps<"/admin/listings">["searchParams"] }) {
  const sp = await searchParams;
  await connection();
  const filters: AdminListingFilters = {
    status: pick(sp.status, Object.keys(F.status.options) as AdminListingFilters["status"][], "all"),
    category: pick(sp.category, ["all", ...CATEGORIES.map((c) => c.slug)], "all"),
    condition: pick(sp.condition, ["all", ...Object.keys(CONDITIONS)], "all"),
    posted: pick(sp.posted, Object.keys(F.posted.options) as AdminListingFilters["posted"][], "any"),
  };
  const now = new Date();
  const rows = await getAdminListings(filters, now);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <FilterSelect name="status" label={F.status.label} value={filters.status} defaultValue="all" options={Object.entries(F.status.options).map(([value, label]) => ({ value, label }))} />
        <FilterSelect name="category" label={F.category.label} value={filters.category} defaultValue="all" options={[{ value: "all", label: F.category.all }, ...CATEGORIES.map((c) => ({ value: c.slug, label: c.label }))]} />
        <FilterSelect name="condition" label={F.condition.label} value={filters.condition} defaultValue="all" options={[{ value: "all", label: F.condition.all }, ...Object.entries(CONDITIONS).map(([value, c]) => ({ value, label: c.label }))]} />
        <FilterSelect name="posted" label={F.posted.label} value={filters.posted} defaultValue="any" options={Object.entries(F.posted.options).map(([value, label]) => ({ value, label }))} />
      </div>

      <div className="overflow-x-auto rounded-lg border border-line bg-card">
        <div className="min-w-[1100px]">
          <div className={cn(COLS, "type-meta bg-surface text-muted")}>
            {Object.values(T.listingCols).map((c) => (
              <span key={c}>{c}</span>
            ))}
            <span />
          </div>
          {rows.length === 0 && <p className="type-body-m p-10 text-center text-muted">{T.noListings}</p>}
          {rows.map((l) => {
            const state = l.deletedAt ? "deleted" : l.hiddenAt ? "hidden" : l.status;
            const tone: BadgeTone = state === "active" ? "success" : state === "reserved" ? "info" : state === "hidden" ? "danger" : "neutral";
            const reports = l._count.reports;
            const photo = l.photos[0]?.key;
            return (
              <div key={l.id} className={cn(COLS, "relative border-t border-line hover:bg-surface")}>
                <Link href={`/listings/${l.id}`} target="_blank" className="flex min-w-0 items-center gap-2.5 after:absolute after:inset-0">
                  <span className="relative size-10 shrink-0 overflow-hidden rounded-sm bg-surface">
                    {photo ? (
                      <Image unoptimized src={publicUrl(thumbKeyFor(photo))} alt="" fill sizes="40px" className="object-cover" />
                    ) : (
                      <Icon name="tag" size={16} className="absolute inset-0 m-auto text-muted" />
                    )}
                  </span>
                  <span className="type-label-m truncate text-ink-strong">{l.title}</span>
                </Link>
                <Link href={`/admin/users/${l.seller.id}`} className="type-body-s relative z-10 truncate text-ink hover:underline">
                  {l.seller.name}
                </Link>
                <span className="type-body-s text-ink">{CATEGORIES.find((c) => c.slug === l.category)?.label}</span>
                <Condition level={l.condition as ConditionLevel} />
                <span className="type-label-m text-ink-strong">{formatListingPrice(l.price)}</span>
                <span>
                  <Badge tone={tone}>{T.listingRowStatus[state]}</Badge>
                </span>
                <span className={cn("type-label-m", reports > 0 ? "text-danger" : "text-muted")}>{reports}</span>
                <span className="type-body-s text-muted">{formatTimeAgo(l.createdAt, now)}</span>
                {l.deletedAt ? (
                  <span />
                ) : (
                  <AdminActionButton
                    action={setListingHidden.bind(null, l.id, !l.hiddenAt, "")}
                    label={l.hiddenAt ? T.unhide : T.hide}
                    tone={l.hiddenAt ? "muted" : "danger"}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
