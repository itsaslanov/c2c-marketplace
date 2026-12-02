import { Suspense } from "react";
import { ChatListSkeleton } from "@/components/loading/skeletons";
import { ChatListView } from "@/components/chat/ChatListView";
import { Icon } from "@/components/ui/Icon";
import { CHAT_COPY as T } from "@/constants/chat";
import { getChatList } from "@/lib/chat/queries";
import { requireUser } from "@/lib/session";

export const metadata = { title: "Chats" };

// Chats: Figma M29 / M35 (mobile list). On desktop the list is the layout's left pane; this shows a hint.
export default function ChatsPage() {
  return (
    <>
      <div className="flex flex-col gap-4 px-5 pt-3 pb-8 lg:hidden">
        <h1 className="type-h1 text-ink-strong">{T.chats}</h1>
        <Suspense fallback={<ChatListSkeleton />}>
          <MobileList />
        </Suspense>
      </div>
      <div className="hidden h-full flex-col items-center justify-center gap-3 text-muted lg:flex">
        <Icon name="chat" size={32} />
        <p className="type-body-m">{T.pickChat}</p>
      </div>
    </>
  );
}

async function MobileList() {
  const user = await requireUser("/chat");
  return <ChatListView initial={await getChatList(user.id)} variant="page" />;
}
