import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Search"}
      route={"/search"}
      mobile={"M31 Search results, M32 Filters, M34 No results"}
      desktop={"D26 Search results, D27 No results"}
      notes={"Filters: sheet on mobile, sidebar on desktop."}
    />
  );
}
