import { MessageRole, Message, User } from '@prisma/client';
import { CreateMessageData, MessageWithUser } from '../types/message';
import prisma from '../config/database';

export class PrismaMessageRepository {
  private prisma = prisma;

  async createMessage(data: CreateMessageData): Promise<MessageWithUser> {
    const message = await this.prisma.message.create({
      data,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
    return message;
  }

  async findManyByUserId(userId: string): Promise<MessageWithUser[]> {
    const messages = await this.prisma.message.findMany({
      where: {
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
    return messages;
  }

  async findByIdAndUserId(id: string, userId: string): Promise<MessageWithUser | null> {
    const message = await this.prisma.message.findFirst({
      where: {
        id,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
    return message;
  }
}

