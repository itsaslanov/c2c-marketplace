import { ScreenPlaceholder } from "@/components/dev/ScreenPlaceholder";

export default function Page() {
  return (
    <ScreenPlaceholder
      title={"Chats"}
      route={"/chat"}
      mobile={"M29 Chats, M35 Chats empty"}
      desktop={"D3 Inbox (3 panes, 1200px wide, full height)"}
    />
  );
}
