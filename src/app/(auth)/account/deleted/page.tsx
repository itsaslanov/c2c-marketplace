import Link from "next/link";
import { AuthShell } from "@/components/auth/AuthShell";
import { buttonStyles } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ACCOUNT_DELETION, DELETE_COPY as T } from "@/constants/profile";

export const metadata = { title: "Account scheduled for deletion" };

// Shown right after "Delete account" (the user is already logged out). No Figma frame; built from tokens.
export default function AccountDeletedPage() {
  return (
    <AuthShell>
      <span className="flex size-[72px] items-center justify-center rounded-full bg-surface text-ink">
        <Icon name="trash" size={28} />
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="type-h1 text-ink-strong">{T.doneTitle}</h1>
        <p className="type-body-m text-muted">{T.doneText(ACCOUNT_DELETION.graceDays)}</p>
      </div>
      <Link href="/" className={buttonStyles({ fullWidth: true })}>
        {T.home}
      </Link>
    </AuthShell>
  );
}
