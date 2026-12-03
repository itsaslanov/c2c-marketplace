import Link from "next/link";
import { moderationReason } from "@/constants/moderation";
import { Suspense } from "react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { Badge } from "@/components/ui/Badge";
import { ACTION_LABELS, ADMIN_COPY as T } from "@/constants/admin";
import { formatAdminTime } from "@/lib/admin/format";
import { getAuditLog } from "@/lib/admin/queries";
import { cn } from "@/lib/cn";

// A7 · Audit log: Time 140 · Admin 120 · Action 170 · Target 200 · Note (fill). Newest first.
const COLS = "grid grid-cols-[140px_120px_170px_200px_minmax(0,1fr)] items-center gap-4 px-5 py-3";

export default function AuditLogPage() {
  return (
    <>
      <AdminHeader title={T.auditTitle} subtitle={T.auditIntro} />
      <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-surface" />}>
        <AuditLog />
      </Suspense>
    </>
  );
}

async function AuditLog() {
  const rows = await getAuditLog();
  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-card">
      <div className="min-w-[900px]">
        <div className={cn(COLS, "type-meta bg-surface text-muted")}>
          <span>{T.auditCols.time}</span>
          <span>{T.auditCols.admin}</span>
          <span>{T.auditCols.action}</span>
          <span>{T.auditCols.target}</span>
          <span>{T.auditCols.note}</span>
        </div>
        {rows.length === 0 && <p className="type-body-m p-10 text-center text-muted">{T.noActions}</p>}
        {rows.map((r) => {
          const a = ACTION_LABELS[r.action];
          const href = r.targetType === "user" ? `/admin/users/${r.targetId}` : r.targetType === "listing" ? `/listings/${r.targetId}` : null;
          return (
            <div key={r.id} className={cn(COLS, "border-t border-line")}>
              <span className="type-body-s text-muted">{formatAdminTime(r.createdAt)}</span>
              <span className="type-label-m truncate text-ink-strong">{r.admin.name}</span>
              <span>
                <Badge tone={a.tone}>{a.label}</Badge>
              </span>
              {href ? (
                <Link href={href} className="type-body-s truncate text-ink-strong hover:underline">
                  {r.targetLabel}
                </Link>
              ) : (
                <span className="type-body-s truncate text-ink-strong">{r.targetLabel}</span>
              )}
              <span className="type-body-s text-ink">
                {r.reason && <span className="type-label-s text-ink-strong">{moderationReason(r.reason)?.label ?? r.reason}. </span>}
                {r.note || (r.reason ? "" : "—")}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
