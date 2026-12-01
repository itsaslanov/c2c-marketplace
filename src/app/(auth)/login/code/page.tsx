import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Email code"}
      route={"/login/code"}
      mobile={"M15 Email code"}
      desktop={"D14"}
      notes={"6 CodeDigit boxes. (Test flow currently lives on /login.)"}
    />
  );
}
