"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BlockToggle } from "@/components/safety/SafetyActions";
import { ReportSheet } from "@/components/safety/ReportSheet";
import { CHAT_COPY as T } from "@/constants/chat";
import { setChatMuted } from "@/lib/chat/actions";

// Figma D9 "details" (desktop, 320 wide, card, left border, padding 28/24, gap 24):
// person (avatar 64, name H3 + verified, ★ rating Body/S, stats row on surface r12: Sales · Joined, "View profile"
// Secondary M) · divider · "Stay safe" (shield-check + Label/M, 3 tips Body/S with dots) · divider ·
// chat actions (gap 14, Body/M): Mute notifications · Block <name> · Report <name> (danger).
// The design's "Replies ~1 hr" stat isn't tracked, so it's left out.

export type ChatPerson = {
  id: string;
  name: string;
  avatarUrl: string | null;
  sub: string;
  verified: boolean;
  rating: number | null;
  reviewCount: number;
  sales: number;
  joinedYear: number;
};

type Props = {
  roomId: string;
  person: ChatPerson;
  muted: boolean;
  onMutedChange: (muted: boolean) => void;
  blocked: boolean;
  onBlockedChange: (blocked: boolean) => void;
};

export function ChatDetailsPane({ roomId, person, muted, onMutedChange, blocked, onBlockedChange }: Props) {
  const [report, setReport] = useState(false);
  const [pending, startTransition] = useTransition();

  const toggleMute = () =>
    startTransition(async () => {
      const res = await setChatMuted(roomId, !muted).catch(() => null);
      if (res?.ok) onMutedChange(!muted);
    });

  return (
    <aside className="hidden w-80 shrink-0 flex-col gap-6 overflow-y-auto border-l border-line bg-card px-6 py-7 xl:flex">
      <div className="flex flex-col items-center gap-3 text-center">
        <Avatar size={64} src={person.avatarUrl} />
        <span className="flex items-center gap-1.5">
          <span className="type-h3 text-ink-strong">{person.name}</span>
          {person.verified && <Icon name="verified" size={18} className="text-brand" label="Kakao verified" />}
        </span>
        <span className="type-body-s flex items-center gap-1.5 text-muted">
          <Icon name="star" size={14} filled={person.reviewCount > 0} className="text-star" />
          {person.reviewCount > 0 ? `${(person.rating ?? 0).toFixed(1)} · ${T.reviewsCount(person.reviewCount)}` : T.noReviews}
        </span>
        <div className="flex w-full rounded-md bg-surface py-3">
          {[
            [String(person.sales), T.statSales],
            [String(person.joinedYear), T.statJoined],
          ].map(([value, label]) => (
            <div key={label} className="flex flex-1 flex-col items-center gap-0.5">
              <span className="type-label-m text-ink-strong">{value}</span>
              <span className="type-meta text-muted">{label}</span>
            </div>
          ))}
        </div>
        <Link href={`/users/${person.id}`} className={buttonStyles({ type: "secondary", size: "m", fullWidth: true })}>
          {T.viewProfile}
        </Link>
      </div>

      <hr className="border-line" />

      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-2 text-ink-strong">
          <Icon name="shield-check" size={20} />
          <span className="type-label-m">{T.staySafe}</span>
        </span>
        {T.safetyTips.map((tip) => (
          <p key={tip} className="type-body-s flex gap-2.5 text-ink">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted" aria-hidden="true" />
            {tip}
          </p>
        ))}
      </div>

      <hr className="border-line" />

      <div className="flex flex-col items-start gap-3.5">
        <button type="button" disabled={pending} onClick={toggleMute} className="type-body-m flex items-center gap-2.5 text-ink hover:underline disabled:opacity-50">
          <Icon name="bell" size={20} />
          {muted ? T.unmute : T.mute}
        </button>
        <BlockToggle person={person} blocked={blocked} onChange={onBlockedChange} />
        <button type="button" onClick={() => setReport(true)} className="type-body-m flex items-center gap-2.5 text-danger hover:underline">
          <Icon name="flag" size={20} />
          {T.reportName(person.name)}
        </button>
      </div>

      <ReportSheet key={String(report)} open={report} onClose={() => setReport(false)} kind="user" targetId={person.id} person={person} />
    </aside>
  );
}
