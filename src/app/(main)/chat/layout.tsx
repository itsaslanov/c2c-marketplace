import { Suspense } from "react";
import { ChatListSkeleton } from "@/components/loading/skeletons";
import { ChatListView } from "@/components/chat/ChatListView";
import { getChatList } from "@/lib/chat/queries";
import { requireUser } from "@/lib/session";

// Chat shell. Desktop (Figma D3 inbox): conversations (360) | thread, inside one bordered card,
// full height under the top nav. Mobile: just the page (list at /chat, full-screen room at /chat/[id]).
export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:page-container lg:py-6">
      <div className="lg:flex lg:h-[calc(100dvh-72px-48px)] lg:overflow-hidden lg:rounded-lg lg:border lg:border-line lg:bg-card">
        <aside className="hidden w-[360px] shrink-0 overflow-y-auto border-r border-line lg:block">
          <Suspense fallback={<ChatListSkeleton variant="sidebar" />}>
            <ConversationsPane />
          </Suspense>
        </aside>
        <div className="min-w-0 flex-1 lg:bg-bg">{children}</div>
      </div>
    </div>
  );
}

async function ConversationsPane() {
  const user = await requireUser("/chat");
  return <ChatListView initial={await getChatList(user.id)} variant="sidebar" />;
}
