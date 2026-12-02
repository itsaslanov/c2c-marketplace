import { LegalDocument } from "@/components/legal/LegalDocument";
import { TERMS } from "@/constants/legal/terms";

export const metadata = { title: TERMS.title };

export default function TermsPage() {
  return <LegalDocument doc={TERMS} />;
}
