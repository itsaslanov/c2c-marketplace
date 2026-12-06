"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/ui/Icon";
import { AUTH_COPY as T } from "@/constants/auth";
import { backFromLogin } from "@/lib/return-to";

// Sign in (M14 / D13): "Back" to the page that sent the user here (?next=…), home when there is none
// or when that page needs login (Chat, Saved, Sell…: it would only redirect back to /login).
// variant "nav":   desktop top-nav text link (same as D14's "Back").
// variant "arrow": mobile chevron above the wordmark (same as M15's back arrow).
type Variant = "nav" | "arrow";

function BackLink({ href, variant }: { href: string; variant: Variant }) {
  return variant === "nav" ? (
    <Link href={href} className="type-label-m text-muted hover:text-ink">
      {T.back}
    </Link>
  ) : (
    <Link href={href} className="-mt-2 -ml-2.5 flex size-11 items-center justify-center self-start text-ink lg:hidden">
      <Icon name="chevron-left" label={T.back} />
    </Link>
  );
}

function FromSearchParams({ variant }: { variant: Variant }) {
  const href = backFromLogin(useSearchParams().get("next"));
  return <BackLink href={href} variant={variant} />;
}

export function ReturnBackLink({ variant }: { variant: Variant }) {
  // ?next is request data: read it inside <Suspense>; until then the link points home.
  return (
    <Suspense fallback={<BackLink href="/" variant={variant} />}>
      <FromSearchParams variant={variant} />
    </Suspense>
  );
}
