import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Edit listing"}
      route={"/listings/[id]/edit"}
      mobile={"M28 Edit listing"}
      desktop={"D25 Edit listing"}
    />
  );
}
