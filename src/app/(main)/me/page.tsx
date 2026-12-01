import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"My page"}
      route={"/me"}
      mobile={"M24 My page"}
      notes={"Login required."}
    />
  );
}
