import { Socket } from 'socket.io';
import { ExtendedError } from 'socket.io/dist/namespace';
import { verifyToken } from '../utils/jwt';
import prisma from '../config/database';

export interface AuthenticatedSocket extends Socket {
  userId?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  currentRoom?: string;
}

export interface AuthenticatedSocket extends Socket {
  userId?: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  currentRoom?: string;
}

export async function websocketAuthMiddleware(
  socket: AuthenticatedSocket,
  next: (err?: ExtendedError) => void
): Promise<void> {
  try {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.replace('Bearer ', '');

    if (!token) {
      return next(new Error('Token não fornecido'));
    }

    const decoded = verifyToken(token);

    const userId = (decoded as any).sub || decoded.userId;

    if (!userId) {
      return next(new Error('Token inválido'));
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });

    if (!user) {
      return next(new Error('Usuário não encontrado'));
    }

    socket.userId = userId;
    socket.user = user;

    next();
  } catch (error) {
    socket.emit('error', { message: 'Token inválido ou expirado' });
    next(new Error('Autenticação falhou'));
  }
}

