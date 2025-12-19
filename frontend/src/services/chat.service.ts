import type { Message } from './types/chat.types';
import api from './api';

export const chatService = {
  async getMessages(): Promise<{ messages: Message[] }> {
    const response = await api.get('/chat/messages');
    return response.data.data || { messages: [] };
  },
};
