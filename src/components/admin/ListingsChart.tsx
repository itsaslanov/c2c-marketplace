import { ADMIN_COPY as T } from "@/constants/admin";
import { cn } from "@/lib/cn";

// A1 "New listings · last 30 days": one series, 30 bars (gap 6, 200 high). brand-soft, today = brand.
// Rounded tops anchored to the baseline; hover shows the day + count; a hidden table for screen readers.
const fmtDay = (key: string) => new Date(`${key}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric" });

export function ListingsChart({ days }: { days: { day: string; count: number }[] }) {
  const max = Math.max(1, ...days.map((d) => d.count));

  return (
    <figure className="flex flex-col gap-2">
      <div className="flex h-[200px] items-end gap-1.5 border-b border-line" aria-hidden>
        {days.map((d, i) => {
          const today = i === days.length - 1;
          return (
            <div key={d.day} className="group relative flex h-full flex-1 items-end">
              <div
                className={cn("w-full rounded-t-[4px] transition-colors", today ? "bg-brand" : "bg-brand-soft group-hover:bg-brand/60")}
                style={{ height: `${Math.max(d.count > 0 ? 2 : 0, (d.count / max) * 100)}%` }}
              />
              <span className="type-meta pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 hidden -translate-x-1/2 rounded-sm bg-ink-strong px-2 py-1 whitespace-nowrap text-card group-hover:block">
                {fmtDay(d.day)} · {d.count}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="type-meta flex justify-between text-muted" aria-hidden>
        <span>{fmtDay(days[0].day)}</span>
        <span>{T.chartToday}</span>
      </figcaption>
      <table className="sr-only">
        <caption>{T.chartCaption}</caption>
        <tbody>
          {days.map((d) => (
            <tr key={d.day}>
              <th scope="row">{fmtDay(d.day)}</th>
              <td>{d.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
