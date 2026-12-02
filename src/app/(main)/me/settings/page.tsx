import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { SettingsSkeleton } from "@/components/loading/skeletons";
import { AccountStatusBanner } from "@/components/safety/AccountStatusBanner";
import { LEGAL_COPY } from "@/constants/legal/types";
import { AccountSettings } from "@/components/profile/AccountSettings";
import { Icon } from "@/components/ui/Icon";
import { PROFILE_COPY as T } from "@/constants/profile";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { avatarUrl } from "@/lib/storage";
import { getMyBlockedUsers } from "@/lib/safety/blocks";

export const metadata = { title: "Account settings" };

// Account settings: Figma M18 (mobile) + D17 (desktop).
// Mobile: header (back + "Account" H3) · body padding 12/24. Desktop: 240 sidebar + gap 64 + card (padding 40, radius 20).

export default function SettingsPage() {
  return (
    <Suspense fallback={<SettingsSkeleton />}>
      <Settings />
    </Suspense>
  );
}

async function Settings() {
  const user = await requireUser("/me/settings");
  await connection(); // "suspended for N days" depends on the current time
  const blocked = await getMyBlockedUsers(user.id);
  const profile = await prisma.user.findUniqueOrThrow({
    where: { id: user.id },
    select: { name: true, email: true, emailVerified: true, image: true, city: true, district: true },
  });

  return (
    <>
      <header className="flex items-center gap-3 px-4 pt-3 pb-3 lg:hidden">
        <Link href="/me" className="-ml-2 flex size-11 items-center justify-center text-ink">
          <Icon name="chevron-left" label={T.back} />
        </Link>
        <h1 className="type-h3 text-ink-strong">{T.settingsTitle}</h1>
      </header>

      <div className="px-6 pt-3 pb-10 lg:page-container lg:flex lg:items-start lg:gap-16 lg:pt-12 lg:pb-24">
        {/* D17 sidebar: only "Profile & account" exists yet; the rest come with their features. */}
        <nav className="hidden w-60 shrink-0 flex-col gap-1 lg:flex">
          {T.settingsSidebar.map((item, i) =>
            i === 0 ? (
              <span key={item} className="type-label-m rounded-[10px] bg-card px-3.5 py-2.5 text-ink-strong">
                {item}
              </span>
            ) : (
              <span key={item} className="type-body-m px-3.5 py-2.5 text-muted" aria-disabled="true">
                {item}
              </span>
            ),
          )}
        </nav>

        <div className="flex-1 lg:rounded-lg lg:border lg:border-line lg:bg-card lg:p-10">
          <h1 className="type-h1 mb-7 hidden text-ink-strong lg:block">{T.profileAndAccount}</h1>
          {/* M21 / M22: warned or suspended banner above the profile */}
          <AccountStatusBanner
            status={user.status}
            suspendedUntil={user.suspendedUntil ? new Date(user.suspendedUntil) : null}
            now={new Date()}
            className="mb-7"
          />
          <AccountSettings
            data={{
              name: profile.name,
              email: profile.email,
              emailVerified: profile.emailVerified,
              avatarUrl: avatarUrl(profile.image),
              city: profile.city,
              district: profile.district,
              blockedUsers: blocked.map((b) => ({ id: b.id, name: b.name, avatarUrl: avatarUrl(b.image) })),
            }}
          />
          {/* Legal pages (the desktop footer has them too; mobile has no footer). */}
          <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5">
            {([["/terms", LEGAL_COPY.terms], ["/privacy", LEGAL_COPY.privacy], ["/rules", LEGAL_COPY.rules]] as const).map(([href, label]) => (
              <Link key={href} href={href} className="type-body-s text-muted hover:text-ink">
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
