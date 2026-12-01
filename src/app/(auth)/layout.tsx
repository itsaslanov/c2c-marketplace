import Link from "next/link";
import { siteConfig } from "@/config/site";

// Auth screens (login, code, onboarding): no navbar, centered content.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center p-4">
      <Link href="/" className="mb-6 text-lg font-semibold">
        {siteConfig.name}
      </Link>
      <div className="w-full max-w-sm">{children}</div>
    </main>
  );
}
