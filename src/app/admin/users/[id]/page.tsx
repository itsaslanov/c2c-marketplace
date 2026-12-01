import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"User detail"}
      route={"/admin/users/[id]"}
      admin={"A5 User detail"}
      notes={"Warn / suspend. Every action goes to AdminAction."}
    />
  );
}
