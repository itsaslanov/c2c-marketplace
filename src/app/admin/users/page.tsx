import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Users"}
      route={"/admin/users"}
      admin={"A4 Users"}
    />
  );
}
