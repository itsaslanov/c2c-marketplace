"use client";

import { useRouter } from "next/navigation";
import { BlockToggle } from "./SafetyActions";

// Block / Unblock on a seller profile; re-renders the page afterwards (listings hide / show again).
export function ProfileBlockToggle({ person, blocked }: { person: { id: string; name: string }; blocked: boolean }) {
  const router = useRouter();
  return <BlockToggle person={person} blocked={blocked} onChange={() => router.refresh()} />;
}
