import { LegalDocument } from "@/components/legal/LegalDocument";
import { PRIVACY } from "@/constants/legal/privacy";

export const metadata = { title: PRIVACY.title };

export default function PrivacyPage() {
  return <LegalDocument doc={PRIVACY} />;
}
