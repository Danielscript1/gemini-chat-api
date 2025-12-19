import { PrismaMessageRepository } from '../../../repository/prisma-messages-repository';
import {
  ListMessagesUseCaseRequest,
  ListMessagesUseCaseResponse,
} from './list-messages.types';

export class ListMessagesUseCase {
  constructor(private messagesRepository: PrismaMessageRepository) {}

  async execute({
    userId,
  }: ListMessagesUseCaseRequest): Promise<ListMessagesUseCaseResponse> {
    const messages = await this.messagesRepository.findManyByUserId(userId);

    return {
      messages: messages.map((message) => ({
        id: message.id,
        content: message.content,
        role: message.role,
        userId: message.userId,
        createdAt: message.createdAt,
        user: {
          id: message.user.id,
          name: message.user.name,
          email: message.user.email,
        },
      })),
    };
  }
}


