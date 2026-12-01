import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Listings"}
      route={"/admin/listings"}
      admin={"A3 Listings"}
    />
  );
}
