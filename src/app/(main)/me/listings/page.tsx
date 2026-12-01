import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"My listings"}
      route={"/me/listings"}
      mobile={"M25 Listing actions, M26 Who bought it"}
      desktop={"D22 My listings, D23 Who bought it"}
      notes={"Actions: Edit, Mark sold/reserved, ⋯"}
    />
  );
}
