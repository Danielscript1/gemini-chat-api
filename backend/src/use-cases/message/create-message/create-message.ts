import { MessageRole } from '@prisma/client';
import { PrismaMessageRepository } from '../../../repository/prisma-messages-repository';
import {
  CreateMessageUseCaseRequest,
  CreateMessageUseCaseResponse,
} from './create-message.types';

export class CreateMessageUseCase {
  constructor(private messagesRepository: PrismaMessageRepository) {}

  async execute({
    content,
    role = 'USER',
    userId,
  }: CreateMessageUseCaseRequest): Promise<CreateMessageUseCaseResponse> {
    const messageRole = role === 'ASSISTANT' ? MessageRole.ASSISTANT : MessageRole.USER;

    const message = await this.messagesRepository.createMessage({
      content,
      role: messageRole,
      userId,
    });

    return {
      message: {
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
      },
    };
  }
}


