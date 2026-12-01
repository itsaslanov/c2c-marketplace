import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Notifications"}
      route={"/me/notifications"}
      mobile={"M33 Notifications"}
      desktop={"D29 Notifications dropdown"}
    />
  );
}
