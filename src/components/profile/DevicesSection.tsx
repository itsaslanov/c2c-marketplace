"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PROFILE_COPY as T } from "@/constants/profile";
import { revokeOtherSessions, revokeSession } from "@/lib/account/sessions";

// Settings → Logged-in devices. No Figma frame: SettingsRow-style rows (14/0 padding, bottom border, gap 12),
// icon + "Chrome on Windows" (Body/M ink-strong) + "This device" pill / "Last active 2h ago · Logged in Dec 2" (Body/S muted).
export type Device = { id: string; label: string; mobile: boolean; current: boolean; lastActive: string; signedIn: string };

export function DevicesSection({ devices }: { devices: Device[] }) {
  const [pending, startTransition] = useTransition();
  const [busyId, setBusyId] = useState<string>();
  const [error, setError] = useState<string>();
  const others = devices.filter((d) => !d.current);

  const run = (id: string, fn: () => Promise<{ ok: boolean; error?: string }>) => {
    setBusyId(id);
    setError(undefined);
    startTransition(async () => {
      const res = await fn();
      if (!res.ok) setError(res.error);
      setBusyId(undefined);
    });
  };

  return (
    <section className="flex flex-col">
      <h2 className="type-h3 mb-1 text-ink-strong">{T.sectionDevices}</h2>
      <p className="type-body-s mb-2 text-muted">{T.devicesIntro}</p>

      {devices.map((d) => (
        <div key={d.id} className="flex items-center gap-3 border-b border-line py-3.5">
          <Icon name={d.mobile ? "phone" : "laptop"} size={22} className="shrink-0 text-ink" />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="flex items-center gap-2">
              <span className="type-body-m truncate text-ink-strong">{d.label}</span>
              {d.current && (
                <span className="type-label-s shrink-0 rounded-pill bg-brand-soft px-2 py-0.5 text-brand">{T.thisDevice}</span>
              )}
            </span>
            <span className="type-body-s text-muted">
              {d.current ? T.activeNow : T.lastActive(d.lastActive)} · {T.signedIn(d.signedIn)}
            </span>
          </div>
          {!d.current && (
            <button
              type="button"
              disabled={pending}
              onClick={() => run(d.id, () => revokeSession(d.id))}
              className="type-label-m shrink-0 text-ink hover:underline disabled:opacity-50"
            >
              {busyId === d.id ? "…" : T.logOutDevice}
            </button>
          )}
        </div>
      ))}

      {others.length === 0 ? (
        <p className="type-body-s pt-3 text-muted">{T.noOtherDevices}</p>
      ) : (
        others.length > 1 && (
          <Button variant="secondary" size="m" disabled={pending} onClick={() => run("all", revokeOtherSessions)} className="mt-4 self-start">
            {T.logOutOthers}
          </Button>
        )
      )}
      {error && (
        <p role="alert" className="type-body-s pt-2 text-danger">
          {error}
        </p>
      )}
    </section>
  );
}
