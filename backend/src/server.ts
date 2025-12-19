import { createServer } from 'http';
import { app, PORT } from './app';
import { WebSocketService } from './services/websocket.service';
import { websocketAuthMiddleware } from './middlewares/websocket-auth.middleware';

const httpServer = createServer(app);

const wsService = new WebSocketService(httpServer);

wsService.getIO().use(websocketAuthMiddleware);

httpServer.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📡 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔌 WebSocket ativo`);
});

