import { cn } from "@/lib/cn";
import { GoogleG, KakaoSymbol } from "./Logo";

// Figma: SocialButton · Provider = kakao | google. 52 high, radius 12, gap 10, Label/M.
// Kakao: #FEE500 container, #191919 symbol + text (Kakao brand rules). Google: card + border line.
type Provider = "kakao" | "google";

const providers: Record<Provider, { label: string; className: string; logo: React.ReactNode }> = {
  kakao: { label: "Continue with Kakao", className: "bg-kakao text-kakao-ink", logo: <KakaoSymbol size={18} /> },
  google: { label: "Continue with Google", className: "bg-card text-ink-strong border border-line", logo: <GoogleG /> },
};

type SocialButtonProps = React.ComponentProps<"button"> & { provider: Provider };

/** `children` replaces the label (e.g. "Link with Kakao", "Opening…"); the logo stays. */
export function SocialButton({ provider, className, type = "button", children, ...props }: SocialButtonProps) {
  const p = providers[provider];
  return (
    <button
      type={type}
      className={cn(
        "type-label-m flex h-[52px] w-full items-center justify-center gap-2.5 rounded-md transition hover:brightness-95",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-strong",
        "disabled:pointer-events-none disabled:opacity-50",
        p.className,
        className,
      )}
      {...props}
    >
      {p.logo}
      {children ?? p.label}
    </button>
  );
}
