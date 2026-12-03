import { Icon } from "@/components/ui/Icon";
import { StatusBanner } from "@/components/ui/StatusBanner";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LEGAL_COPY } from "@/constants/legal/types";
import { MODERATION_COPY as T, moderationReason } from "@/constants/moderation";
import { formatAdminDay } from "@/lib/admin/format";

// M21 / M22 (D19 / D20): warned or suspended banner at the top of Account settings. Nothing for active users.
// A ban is "suspended" without an end date. When the admin picked a reason, its label + standard explanation are shown
// (the admin's internal note never is).
export function AccountStatusBanner({
  status,
  suspendedUntil,
  reason: reasonSlug,
  now,
  className,
}: {
  status: string;
  suspendedUntil: Date | null;
  reason: string | null;
  now: Date;
  className?: string;
}) {
  const reason = moderationReason(reasonSlug);
  const reasonLine = reason && (
    <p className="type-body-s text-ink">
      <span className="type-label-m text-ink-strong">
        {T.reasonLabel} {reason.label}.
      </span>{" "}
      {reason.explain}
    </p>
  );
  if (status === "warned")
    return (
      <StatusBanner tone="warning" title={T.warnedTitle} reason={T.warnedReason} className={className}>
        {reasonLine}
        <BannerLinks />
      </StatusBanner>
    );
  if (status !== "suspended") return null;

  const days = suspendedUntil ? Math.max(1, Math.ceil((suspendedUntil.getTime() - now.getTime()) / 86_400_000)) : null;
  return (
    <StatusBanner
      tone="suspended"
      title={T.suspendedTitle(days)}
      reason={suspendedUntil ? T.suspendedUntil(formatAdminDay(suspendedUntil)) : T.bannedReason}
      className={className}
    >
      {reasonLine}
      <ul className="flex flex-col gap-1.5">
        <li className="type-body-s flex items-center gap-2 text-ink">
          <Icon name="check" size={16} />
          {T.canDo}
        </li>
        <li className="type-body-s flex items-center gap-2 text-ink">
          <Icon name="x" size={16} />
          {T.cantDo}
        </li>
      </ul>
      <BannerLinks />
    </StatusBanner>
  );
}

// M21 / M22 links: "Appeal this decision" (email, once the contact address exists) · "Community rules".
function BannerLinks() {
  const email = siteConfig.legal.contactEmail;
  return (
    <div className="flex flex-wrap items-center gap-4">
      {email && (
        <a href={`mailto:${email}?subject=${encodeURIComponent(LEGAL_COPY.appeal)}`} className="type-label-m text-ink-strong hover:underline">
          {LEGAL_COPY.appeal}
        </a>
      )}
      <Link href="/rules" className="type-label-m text-muted hover:underline">
        {LEGAL_COPY.rules}
      </Link>
    </div>
  );
}
