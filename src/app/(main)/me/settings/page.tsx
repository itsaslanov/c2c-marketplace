import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Account settings"}
      route={"/me/settings"}
      mobile={"M18 Account settings, M19 Edit name sheet"}
      desktop={"D17 Account settings"}
      notes={"Email row; \"Linked with Kakao ✓ Verified\" + Switch account. No phone row."}
    />
  );
}
