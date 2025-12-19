import { io, Socket } from 'socket.io-client';
import { authService } from './auth.service';
import type { MessageResponse } from './types/websocket.types';

export type Message = MessageResponse;
export type { MessageResponse };

class WebSocketService {
  private socket: Socket | null = null;
  private listeners: Map<string, Set<(data: any) => void>> = new Map();

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.socket?.connected) {
        resolve();
        return;
      }

      const token = authService.getToken();
      if (!token) {
        reject(new Error('Token não encontrado. Faça login primeiro.'));
        return;
      }

      const API_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:3001';

      this.socket = io(API_URL, {
        auth: {
          token,
        },
        transports: ['websocket', 'polling'],
      });

      this.socket.on('connect', () => {
        resolve();
      });

      this.socket.on('disconnect', () => {});

      this.socket.on('connect_error', (error) => {
        reject(error);
      });
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.listeners.clear();
    }
  }

  sendMessage(content: string, role: 'USER' | 'ASSISTANT' = 'USER', userId?: string): Promise<void> {
    return new Promise(async (resolve, reject) => {
      if (!this.socket?.connected) {
        try {
          await this.connect();
        } catch (error) {
          reject(new Error('Não foi possível conectar ao WebSocket'));
          return;
        }
      }

      this.socket?.emit(
        'send_message',
        {
          content,
          role,
          userId: userId || authService.getUser()?.id,
        },
        (response: { success: boolean; error?: string }) => {
          if (response.success) {
            resolve();
          } else {
            reject(new Error(response.error || 'Erro ao enviar mensagem'));
          }
        }
      );
    });
  }

  onMessageReceived(callback: (message: MessageResponse) => void): () => void {
    if (!this.socket) {
      this.connect();
    }

    const eventName = 'message_received';
    
    if (!this.listeners.has(eventName)) {
      this.listeners.set(eventName, new Set());
    }

    this.listeners.get(eventName)!.add(callback);

    this.socket?.on(eventName, callback);

    return () => {
      this.listeners.get(eventName)?.delete(callback);
      this.socket?.off(eventName, callback);
    };
  }

}

export const websocketService = new WebSocketService();
