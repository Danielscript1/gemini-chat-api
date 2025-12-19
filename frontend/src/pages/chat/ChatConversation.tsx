import { useState, useEffect } from "react";
import { ChatLayout } from "./ChatLayout";
import { MessagesContainer } from "@/components/chat/MessagesContainer";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { chatService } from "@/services/chat.service";
import { authService } from "@/services/auth.service";
import { websocketService, type MessageResponse } from "@/services/websocket.service";
import type { Message } from "@/services/types/chat.types";
import { toast } from "react-toast";

export function ChatConversation() {
  const currentUserId = authService.getUser()?.id || "";
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!currentUserId) return;

    const loadMessages = async () => {
      try {
        setIsLoading(true);
        const response = await chatService.getMessages();
        
        const chatMessages: Message[] = response.messages.map((msg: any) => ({
          id: msg.id,
          text: msg.content,
          senderId: msg.userId,
          role: msg.role,
          createdAt: msg.createdAt,
          sender: msg.user,
        }));
        
        setMessages(chatMessages);
      } catch (error) {
       toast.error('Ops! ao carregar a message')
      } finally {
        setIsLoading(false);
      }
    };

    loadMessages();

    let unsubscribe: (() => void) | null = null;

    const setupWebSocket = async () => {
      try {
        await websocketService.connect();
        
        unsubscribe = websocketService.onMessageReceived((message: MessageResponse) => {
          const chatMessage: Message = {
            id: message.id,
            text: message.content,
            senderId: message.userId,
            role: message.role,
            createdAt: new Date(message.createdAt).toISOString(),
            sender: message.user,
          };

          setMessages((prev) => {
            if (prev.some((m) => m.id === message.id)) return prev;
            return [...prev, chatMessage];
          });
        });
      } catch (error) {
        toast.error('Ops! tente novamente mais tarde')
      }
    };

    setupWebSocket();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [currentUserId]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isSending || !currentUserId) return;

    try {
      setIsSending(true);
      await websocketService.sendMessage(text.trim(), 'USER', currentUserId);
    } catch (error) {
      toast.error('Ops! tente novamente mais tarde')
    } finally {
      setIsSending(false);
    }
  };

  if (isLoading) {
    return (
      <ChatLayout>
        <MessagesContainer>
          <div className="flex items-center justify-center h-full">
            <p className="text-[var(--color-text-secondary)]">Carregando mensagens...</p>
          </div>
        </MessagesContainer>
      </ChatLayout>
    );
  }

  return (
    <ChatLayout showInput onSendMessage={handleSendMessage}>
      <MessagesContainer>
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-[var(--color-text-secondary)]">Nenhuma mensagem ainda. Comece a conversar!</p>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.text}
              isMe={message.role === 'USER'}
            />
          ))
        )}
      </MessagesContainer>
    </ChatLayout>
  );
}
