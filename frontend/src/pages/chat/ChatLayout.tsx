
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatInput } from "@/components/chat/ChatInput";
import type { ChatLayoutProps } from "@/types/chat";


export function ChatLayout({ children, showInput = false, onSendMessage }:ChatLayoutProps) {
  return (
    <div className="h-screen flex flex-col bg-[var(--color-background-secondary)]">
      
      <ChatHeader />

      <main className="flex-1 overflow-y-auto p-4 scroll-smooth min-h-0">
        {children}
      </main>

      {showInput && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-background)] px-4 pt-4 pb-4 shadow-lg !p-6">
          <ChatInput onSendMessage={onSendMessage} />
        </div>
      )}
    </div>
  );
}
