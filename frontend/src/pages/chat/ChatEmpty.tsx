import { SiWechat } from "react-icons/si";
import { ChatLayout } from "./ChatLayout";
import { useChatEmpty } from "./useChatEmpty";

export function ChatEmpty() {
  const { messages, isLoading, handleStartConversation, handleOpenConversation } = useChatEmpty();

  if (isLoading) {
    return (
      <ChatLayout>
        <div className="flex items-center justify-center h-full">
          <p className="text-[var(--color-text-secondary)]">Carregando conversas...</p>
        </div>
      </ChatLayout>
    );
  }

  return (
    <ChatLayout>
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-center p-4 border-b border-[var(--color-border)]">
          <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
            Conversas
          </h1>
          <button 
            onClick={handleStartConversation}
            className="cursor-pointer bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:bg-[var(--color-primary-hover)] transition-colors text-sm"
          >
            Nova conversa
          </button>
        </div>

        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4">
            <div className="text-5xl">
              <SiWechat style={{ color: 'var(--color-primary)' }}/>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
                Nenhuma conversa ainda
              </h2>
              <p className="text-[var(--color-text-secondary)]">
                Inicie uma conversa para começar
              </p>
            </div>
            <button 
              onClick={handleStartConversation}
              className="bg-[var(--color-primary)] text-white px-6 py-3 rounded-xl hover:bg-[var(--color-primary-hover)] transition-colors"
            >
              Iniciar conversa
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto">
            {messages
              .filter((message) => message.sender)
              .map((message) => {
                const senderName = message.sender?.name || 'Usuário';
                const initial = senderName.charAt(0).toUpperCase();
                
                return (
                  <button
                    key={message.id}
                    onClick={handleOpenConversation}
                    className="w-full p-4 border-b border-[var(--color-border)] hover:bg-[var(--color-background-tertiary)] transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white font-semibold">
                        {initial}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-[var(--color-text-primary)] truncate">
                            {message.role === 'ASSISTANT' ? 'Assistente' : senderName}
                          </p>
                          <span className="text-xs text-[var(--color-text-secondary)]">
                            {new Date(message.createdAt).toLocaleDateString('pt-BR')}
                          </span>
                        </div>
                        <p className="text-sm text-[var(--color-text-secondary)] truncate">
                          {message.text}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
          </div>
        )}
      </div>
    </ChatLayout>
  );
}
