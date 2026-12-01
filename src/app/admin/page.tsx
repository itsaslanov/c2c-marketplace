import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Dashboard"}
      route={"/admin"}
      admin={"A1 Dashboard"}
    />
  );
}
