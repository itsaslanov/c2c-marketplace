import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Saved"}
      route={"/me/saved"}
      mobile={"M30 Saved, M36 Saved empty"}
      desktop={"D28 Saved"}
    />
  );
}
