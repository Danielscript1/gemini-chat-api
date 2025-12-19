import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/auth.service';
import { chatService } from '@/services/chat.service';
import { toast } from 'react-toast';
import type { Message } from '@/services/types/chat.types';

export function useChatEmpty() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = 'Conversas';
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      setIsLoading(true);
      const response = await chatService.getMessages();
      
      const formattedMessages: Message[] = (response.messages || []).map((msg: any) => ({
        id: msg.id,
        text: msg.content,
        senderId: msg.userId,
        role: msg.role,
        createdAt: msg.createdAt,
        sender: msg.user || {
          id: msg.userId,
          name: 'Usuário',
          email: '',
        },
      }));
      
      setMessages(formattedMessages);
    } catch (error) {
      toast.error('Ops! error ao carregar as mensagens')
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartConversation = () => {
    const currentUser = authService.getUser();
    
    if (!currentUser?.id) {
      toast.error('Usuário não autenticado');
      navigate('/');
      return;
    }

    navigate(`/chat/${currentUser.id}`);
  };

  const handleOpenConversation = () => {
    const currentUser = authService.getUser();
    if (currentUser?.id) {
      navigate(`/chat/${currentUser.id}`);
    }
  };

  const recentMessages = messages
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 10);

  return {
    messages: recentMessages,
    isLoading,
    handleStartConversation,
    handleOpenConversation,
  };
}