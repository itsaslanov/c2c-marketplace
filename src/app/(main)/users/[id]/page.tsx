import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Seller profile"}
      route={"/users/[id]"}
      mobile={"M13 Seller profile"}
      desktop={"D12 Seller profile"}
      notes={"Reviews, listings."}
    />
  );
}
