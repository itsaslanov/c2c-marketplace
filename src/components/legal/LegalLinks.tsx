import Link from "next/link";
import { Fragment } from "react";
import { LEGAL_COPY } from "@/constants/legal/types";

// Turns "Terms of Service" / "Privacy Policy" inside a sentence into links (login note M14, onboarding consent M16).
// New tab, so a half-filled form isn't lost. Works in server and client components (no hooks).
const PAGES: Record<string, string> = { [LEGAL_COPY.terms]: "/terms", [LEGAL_COPY.privacy]: "/privacy" };
const SPLIT = new RegExp(`(${Object.keys(PAGES).join("|")})`);

export function LegalLinks({ text }: { text: string }) {
  return text.split(SPLIT).map((part, i) =>
    PAGES[part] ? (
      <Link key={i} href={PAGES[part]} target="_blank" className="text-ink-strong underline underline-offset-2">
        {part}
      </Link>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
