import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Finish profile"}
      route={"/onboarding"}
      mobile={"M16 Finish profile"}
      desktop={"D15"}
      notes={"Name, photo, area."}
    />
  );
}
