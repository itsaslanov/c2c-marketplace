import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Listing detail"}
      route={"/listings/[id]"}
      mobile={"Listing detail"}
      desktop={"Listing detail"}
      notes={"Condition + default description, SellerRow."}
    />
  );
}
