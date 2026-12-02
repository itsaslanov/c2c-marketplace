import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { ADMIN_COPY as T } from "@/constants/admin";
import { areaLabel } from "@/constants/areas";
import { formatMonthYear, userStatusChip } from "@/lib/admin/format";
import { getUsers } from "@/lib/admin/queries";
import { cn } from "@/lib/cn";
import { avatarUrl } from "@/lib/storage";

// A4 · Users: table (card, border, radius 16). Row padding 12/20, gap 16. ?q= searches name or email.
const COLS = "grid grid-cols-[minmax(0,1fr)_170px_120px_80px_80px_170px_90px_24px] items-center gap-4 px-5 py-3";

export default function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-surface" />}>
      <Users searchParams={searchParams} />
    </Suspense>
  );
}

async function Users({ searchParams }: { searchParams: PageProps<"/admin/users">["searchParams"] }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q : undefined;
  await connection();
  const { total, users } = await getUsers(query);
  const now = new Date();

  return (
    <>
      <AdminHeader title={T.usersTitle} subtitle={T.accounts(total)} q={query} />
      <div className="overflow-x-auto rounded-lg border border-line bg-card">
        <div className="min-w-[1000px]">
          <div className={cn(COLS, "type-meta bg-surface text-muted")}>
            <span>{T.cols.user}</span>
            <span>{T.cols.area}</span>
            <span>{T.cols.verified}</span>
            <span>{T.cols.listings}</span>
            <span>{T.cols.reports}</span>
            <span>{T.cols.status}</span>
            <span>{T.cols.joined}</span>
            <span />
          </div>
          {users.length === 0 && <p className="type-body-m p-10 text-center text-muted">{T.noUsers}</p>}
          {users.map((u) => {
            const chip = userStatusChip(u, now);
            const reports = u._count.reportsAgainst;
            return (
              <Link key={u.id} href={`/admin/users/${u.id}`} className={cn(COLS, "border-t border-line hover:bg-surface")}>
                <span className="flex min-w-0 items-center gap-2.5">
                  <Avatar size={32} src={avatarUrl(u.image)} />
                  <span className="flex min-w-0 flex-col">
                    <span className="type-label-m truncate text-ink-strong">
                      {u.name || T.noName}
                      {u.role === "admin" && <Badge className="ml-1.5 align-middle">{T.roleAdmin}</Badge>}
                    </span>
                    <span className="type-meta truncate text-muted">{u.email}</span>
                  </span>
                </span>
                <span className="type-body-s truncate text-ink">{u.city ? areaLabel(u.city, u.district) : "—"}</span>
                <span>{u.accounts.length > 0 ? <Badge tone="success">Kakao</Badge> : <span className="type-body-s text-muted">—</span>}</span>
                <span className="type-body-s text-ink">{u._count.listings}</span>
                <span className={cn("type-label-m", reports > 0 ? "text-danger" : "text-muted")}>{reports}</span>
                <span>
                  <Badge tone={chip.tone}>{chip.label}</Badge>
                </span>
                <span className="type-body-s text-muted">{formatMonthYear(u.createdAt)}</span>
                <Icon name="chevron-right" size={18} className="justify-self-end text-muted" />
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
