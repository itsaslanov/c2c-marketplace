"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { authClient } from "@/lib/auth-client";
import { avatarUrl } from "@/lib/public-url";

// Top nav avatar (D1 "avatar" 36): the logged-in user's photo, or the default user icon
// (logged out / no photo yet). Reads the session in the browser so the rest of the nav stays static.
export function NavAvatar() {
  const { data: session } = authClient.useSession();
  return (
    <Link href="/me" aria-label="My page" className="rounded-full">
      <Avatar size={36} src={avatarUrl(session?.user.image)} />
    </Link>
  );
}
