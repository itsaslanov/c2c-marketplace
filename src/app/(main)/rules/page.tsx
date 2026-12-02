import { LegalDocument } from "@/components/legal/LegalDocument";
import { RULES } from "@/constants/legal/rules";

export const metadata = { title: RULES.title };

export default function RulesPage() {
  return <LegalDocument doc={RULES} />;
}
