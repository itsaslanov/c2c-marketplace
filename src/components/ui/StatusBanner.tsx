import Link from "next/link";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

// Figma: StatusBanner · Tone = warning | suspended | info. Padding 16, gap 10, radius 14.
// Head: icon + title (Label/M, tone ink). Reason: Body/S ink. Action: Label/M ink-strong.
type Tone = "warning" | "suspended" | "info";

const tones: Record<Tone, { box: string; title: string; icon: IconName }> = {
  warning: { box: "bg-cond-fair-bg", title: "text-cond-fair-ink", icon: "flag" },
  suspended: { box: "bg-danger-soft", title: "text-danger", icon: "shield" },
  info: { box: "bg-cond-good-bg", title: "text-cond-good-ink", icon: "shield-check" },
};

type StatusBannerProps = {
  tone: Tone;
  title: string;
  reason?: string;
  action?: { label: string; href: string };
  /** Extra rows under the reason (M22 "You can still… / You can't…"). */
  children?: React.ReactNode;
  className?: string;
};

export function StatusBanner({ tone, title, reason, action, children, className }: StatusBannerProps) {
  const t = tones[tone];
  return (
    <div role={tone === "info" ? "status" : "alert"} className={cn("flex flex-col gap-2.5 rounded-[14px] p-4", t.box, className)}>
      <div className={cn("flex items-center gap-2.5", t.title)}>
        <Icon name={t.icon} size={20} />
        <p className="type-label-m">{title}</p>
      </div>
      {reason && <p className="type-body-s text-ink">{reason}</p>}
      {children}
      {action && (
        <Link href={action.href} className="type-label-m self-start text-ink-strong underline-offset-2 hover:underline">
          {action.label}
        </Link>
      )}
    </div>
  );
}
