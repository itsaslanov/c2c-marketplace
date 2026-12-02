import Link from "next/link";
import { Suspense } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { avatarUrl } from "@/lib/public-url";
import { getSession } from "@/lib/session";

// Top nav avatar (D1 "avatar" 36): the logged-in user's photo, or the default user icon
// (logged out / no photo yet). The session is read on the server inside Suspense, so the rest
// of the nav stays in the static shell and the browser makes no extra /api/auth/get-session call.
export function NavAvatar() {
  return (
    <Link href="/me" aria-label="My page" className="rounded-full">
      <Suspense fallback={<Avatar size={36} />}>
        <SessionAvatar />
      </Suspense>
    </Link>
  );
}

async function SessionAvatar() {
  const session = await getSession();
  return <Avatar size={36} src={avatarUrl(session?.user.image)} />;
}
