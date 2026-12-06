import Link from "next/link";
import { Wordmark } from "@/components/layout/Wordmark";
import { cn } from "@/lib/cn";

// Frame for the auth screens.
// Desktop (D13/D14): top nav (padding 20/120: wordmark … optional "Back"), then a centered card
//   440 wide, padding 40, radius 20, border line, gap 20; main area padding-bottom 72.
// Mobile (M14/M15): no card, padding 24 sides; top padding 96 (sign in) or 56 (code screen, back arrow).
type AuthShellProps = {
  children: React.ReactNode;
  /** Desktop top-nav "Back": a fixed link (D14) or a ready element (sign in: back to ?next). */
  back?: { href: string; label: string } | React.ReactNode;
  /** M14 starts lower (96) than M15 (56, which has a back arrow on top). */
  mobileTop?: "sign-in" | "code";
};

export function AuthShell({ children, back, mobileTop = "sign-in" }: AuthShellProps) {
  return (
    <>
      <header className="page-container hidden items-center py-5 lg:flex">
        <Wordmark />
        <span className="flex-1" />
        {back && typeof back === "object" && "href" in back ? (
          <Link href={back.href} className="type-label-m text-muted hover:text-ink">
            {back.label}
          </Link>
        ) : (
          back
        )}
      </header>

      <div className="flex flex-1 flex-col lg:items-center lg:justify-center lg:pb-[72px]">
        <div
          className={cn(
            "flex w-full flex-col gap-5 px-6 pb-8",
            mobileTop === "sign-in" ? "pt-24" : "pt-14",
            "lg:w-[440px] lg:rounded-lg lg:border lg:border-line lg:bg-card lg:p-10",
          )}
        >
          {children}
        </div>
      </div>
    </>
  );
}
