import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Sell an item"}
      route={"/listings/new"}
      mobile={"Sell flow"}
      desktop={"Sell flow"}
      notes={"Photos (max 5), category, condition, price, area."}
    />
  );
}
