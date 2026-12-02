import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

// Figma: SettingsRow. Row padding 14/0, gap 12, bottom border line.
// Text column (gap 4): label Body/S muted, value Body/M ink-strong (+ optional badge).
// Right side: an action (e.g. "Change", Label/M ink) or a chevron when the whole row is a link.
type SettingsRowProps = {
  label: string;
  value: React.ReactNode;
  badge?: React.ReactNode;
  /** Extra line under the value (Body/S muted), e.g. the Verification row's note. */
  hint?: string;
  /** Right-side action, e.g. <button>Change</button>. */
  action?: React.ReactNode;
  /** Makes the whole row a link with a chevron. */
  href?: string;
  className?: string;
};

export function SettingsRow({ label, value, badge, hint, action, href, className }: SettingsRowProps) {
  const content = (
    <>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="type-body-s text-muted">{label}</span>
        <span className="flex items-center gap-2">
          <span className="type-body-m truncate text-ink-strong">{value}</span>
          {badge}
        </span>
        {hint && <span className="type-body-s text-muted">{hint}</span>}
      </div>
      {action && <div className="type-label-m shrink-0 text-ink">{action}</div>}
      {href && <Icon name="chevron-right" size={20} className="text-muted" />}
    </>
  );

  const rowClass = cn("flex items-center gap-3 border-b border-line py-3.5", className);

  return href ? (
    <Link href={href} className={cn(rowClass, "hover:bg-surface/50")}>
      {content}
    </Link>
  ) : (
    <div className={rowClass}>{content}</div>
  );
}
