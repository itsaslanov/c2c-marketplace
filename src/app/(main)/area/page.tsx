import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Area picker"}
      route={"/area"}
      mobile={"M37 Area picker"}
      notes={"Sheet on mobile, modal on desktop."}
    />
  );
}
