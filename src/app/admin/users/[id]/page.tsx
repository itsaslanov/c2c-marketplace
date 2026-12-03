import Link from "next/link";
import { moderationReason } from "@/constants/moderation";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { UserModeration } from "@/components/admin/UserModeration";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Tab, Tabs } from "@/components/ui/Tabs";
import { ACTION_LABELS, ADMIN_COPY as T } from "@/constants/admin";
import { areaLabel } from "@/constants/areas";
import { formatAdminDay, formatAdminTime, formatMonthYear, userStatusChip } from "@/lib/admin/format";
import { getUserDetail } from "@/lib/admin/queries";
import { formatListingPrice } from "@/lib/format";
import { getSession } from "@/lib/session";
import { avatarUrl } from "@/lib/storage";

// A5 · User detail: profile card (340) with actions + tabs Reports / Listings / Admin actions. ?tab=
type TabKey = keyof typeof T.tabs;
const TABS = Object.keys(T.tabs) as TabKey[];

export default function UserDetailPage({ params, searchParams }: PageProps<"/admin/users/[id]">) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-surface" />}>
      <UserDetail params={params} searchParams={searchParams} />
    </Suspense>
  );
}

function Kv({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="type-body-s shrink-0 text-muted">{k}</span>
      <span className="type-label-m min-w-0 truncate text-right text-ink-strong">{v}</span>
    </div>
  );
}

async function UserDetail({ params, searchParams }: PageProps<"/admin/users/[id]">) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  await connection();
  const [d, session] = await Promise.all([getUserDetail(id), getSession()]);
  if (!d) notFound();
  const { user } = d;
  const tab = TABS.find((t) => t === sp.tab) ?? "reports";
  const now = new Date();
  const chip = userStatusChip(user, now);
  const provider = user.accounts.find((a) => a.providerId !== "credential")?.providerId;
  const isSelf = session?.user.id === user.id;
  const banned = user.status === "suspended" && !user.suspendedUntil;
  const counts: Record<TabKey, number> = { reports: d.reports.length, listings: d.listings.length, actions: d.actions.length };
  const name = user.name || T.noName;

  return (
    <>
      <AdminHeader
        title={name}
        subtitle={
          <>
            <Link href="/admin/users" className="hover:text-ink">
              {T.usersTitle}
            </Link>{" "}
            / {name}
          </>
        }
      />

      <div className="flex items-start gap-4">
        <section className="flex w-[340px] shrink-0 flex-col gap-3.5 rounded-lg border border-line bg-card p-6">
          <Avatar size={72} src={avatarUrl(user.image)} />
          <h2 className="type-h2 break-words text-ink-strong">{name}</h2>
          <div className="flex flex-wrap gap-1.5">
            <Badge tone={chip.tone}>{chip.label}</Badge>
            <Badge>{provider === "kakao" ? "Kakao" : T.notVerified}</Badge>
            {user.role === "admin" && <Badge tone="info">{T.roleAdmin}</Badge>}
          </div>
          <Kv k={T.email} v={user.email || "—"} />
          <Kv k={T.area} v={user.city ? areaLabel(user.city, user.district) : "—"} />
          <Kv k={T.joined} v={`${formatMonthYear(user.createdAt)} · ${T.provider(provider)}`} />
          <Kv k={T.listings} v={T.listingCounts(d.listingCounts.active, d.listingCounts.sold)} />
          <Kv k={T.rating} v={d.rating.count > 0 ? `${d.rating.average?.toFixed(1)} ★ (${d.rating.count})` : T.noRating} />
          {!isSelf && !user.deletedAt && (
            <UserModeration key={`${user.status}:${user.suspendedUntil?.getTime()}`} userId={user.id} status={user.status} banned={banned} />
          )}
        </section>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Tabs className="gap-7">
            {TABS.map((t) => (
              <Tab key={t} href={`/admin/users/${user.id}${t === "reports" ? "" : `?tab=${t}`}`} selected={t === tab} count={counts[t]}>
                {T.tabs[t]}
              </Tab>
            ))}
          </Tabs>

          {counts[tab] === 0 && <p className="type-body-m rounded-lg border border-line bg-card p-10 text-center text-muted">{T.noActions}</p>}

          {tab === "reports" &&
            d.reports.map((r) => (
              <article key={r.id} className="flex flex-col gap-2 rounded-lg border border-line bg-card p-6">
                <div className="flex items-center gap-2">
                  <span className="type-label-m flex-1 text-ink-strong">{r.reasonLabel}</span>
                  {r.status !== "open" && <Badge>{T.reportStatus[r.status]}</Badge>}
                  <span className="type-meta text-muted">{formatAdminDay(r.createdAt)}</span>
                </div>
                <span className="type-body-s text-muted">
                  {T.reportedBy(r.reporter.name)}
                  {r.listing && ` · ${r.listing.title}`}
                </span>
                <p className="type-body-s text-ink">{r.details ? `“${r.details}”` : T.noNote}</p>
              </article>
            ))}

          {tab === "listings" && counts.listings > 0 && (
            <ul className="overflow-hidden rounded-lg border border-line bg-card">
              {d.listings.map((l) => (
                <li key={l.id} className="border-b border-line last:border-b-0">
                  <Link href={`/listings/${l.id}`} target="_blank" className="flex items-center gap-3 px-5 py-3 hover:bg-surface">
                    <span className="type-label-m min-w-0 flex-1 truncate text-ink-strong">{l.title}</span>
                    {l.hiddenAt && <Badge tone="danger">{T.hidden}</Badge>}
                    <Badge tone={l.status === "active" ? "success" : l.status === "reserved" ? "info" : "neutral"}>{T.listingStatus[l.status]}</Badge>
                    <span className="type-body-s w-28 text-right text-ink">{formatListingPrice(l.price)}</span>
                    <span className="type-meta w-16 text-right text-muted">{formatAdminDay(l.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {tab === "actions" &&
            d.actions.map((a) => (
              <article key={a.id} className="flex flex-col gap-2 rounded-lg border border-line bg-card p-6">
                <div className="flex items-center gap-2">
                  <Badge tone={ACTION_LABELS[a.action].tone}>{ACTION_LABELS[a.action].label}</Badge>
                  <span className="type-body-s flex-1 text-muted">{a.admin.name}</span>
                  <span className="type-meta text-muted">{formatAdminTime(a.createdAt)}</span>
                </div>
                {a.reason && <p className="type-label-s text-ink-strong">{moderationReason(a.reason)?.label ?? a.reason}</p>}
                {a.note && <p className="type-body-s text-ink">{a.note}</p>}
              </article>
            ))}
        </div>
      </div>
    </>
  );
}
