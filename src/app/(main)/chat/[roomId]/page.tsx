import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Chat room"}
      route={"/chat/[roomId]"}
      mobile={"Chat room, M27 Deal done"}
      desktop={"D8 / D9, D24 Deal done"}
      notes={"Deal done banner: \"Deal done · Sold to …\" + Leave a review."}
    />
  );
}
