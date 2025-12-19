import { Server as SocketIOServer } from 'socket.io';
import { Server as HTTPServer } from 'http';
import { SendMessagePayload, MessageResponse } from '../types/websocket';
import { AuthenticatedSocket } from '../middlewares/websocket-auth.middleware';
import { makeCreateMessageUseCase } from '../use-cases/factories/makeCreateMessageUseCase';
import { GeminiService } from './gemini.service';
import { MessageRole } from '@prisma/client';

export class WebSocketService {
  private io: SocketIOServer;

  constructor(httpServer: HTTPServer) {
    this.io = new SocketIOServer(httpServer, {
      cors: {
        origin: process.env.FRONTEND_URL || 'http://localhost:5173',
        credentials: true,
      },
      transports: ['websocket', 'polling'],
    });

    this.setupEventHandlers();
  }

  private setupEventHandlers(): void {
    this.io.on('connection', (socket: AuthenticatedSocket) => {
      const userId = socket.userId!;
      const userRoom = `user:${userId}`;
      socket.join(userRoom);
      socket.on('send_message', async (payload: SendMessagePayload, callback) => {
        try {
          if (!payload.content || !payload.content.trim()) {
            callback?.({ success: false, error: 'Mensagem não pode estar vazia' });
            return;
          }

          const createMessageUseCase = makeCreateMessageUseCase();
          const geminiService = new GeminiService();
          
          const { message: userMessage } = await createMessageUseCase.execute({
            content: payload.content.trim(),
            role: payload.role,
            userId: payload.userId || userId,
          });

          const userResponse: MessageResponse = {
            id: userMessage.id,
            content: userMessage.content,
            role: userMessage.role,
            userId: userMessage.userId,
            createdAt: userMessage.createdAt,
            user: userMessage.user,
          };

          this.io.to(userRoom).emit('message_received', userResponse);
          
          let aiText: string;
          try {
            aiText = await geminiService.sendMessage(userMessage.content);
          } catch (geminiError: any) {
            if (geminiError.message?.includes('API_KEY')) {
              aiText = 'Erro: API Key do Gemini não configurada corretamente.';
            } else if (geminiError.message?.includes('quota') || geminiError.message?.includes('limit')) {
              aiText = 'Limite de uso da API do Gemini atingido. Tente mais tarde.';
            } else {
              aiText = `Erro ao processar: ${geminiError.message || 'Erro desconhecido'}`;
            }
          }

          const { message: aiMessage } = await createMessageUseCase.execute({
                content: aiText,
                role: MessageRole.ASSISTANT,
                userId,
          });

          const aiResponse: MessageResponse = {
            id: aiMessage.id,
            content: aiMessage.content,
            role: aiMessage.role,
            userId: aiMessage.userId,
            createdAt: aiMessage.createdAt,
            user: aiMessage.user,
          };

          this.io.to(userRoom).emit('message_received', aiResponse);
          callback?.({ success: true });
        } catch (error) {
          callback?.({ success: false, error: 'Erro ao enviar mensagem' });
        }
      });

      socket.on('disconnect', () => {});
    });
  }

  public getIO(): SocketIOServer {
    return this.io;
  }
}
