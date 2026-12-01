import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Audit log"}
      route={"/admin/audit-log"}
      admin={"A7 Audit log"}
    />
  );
}
