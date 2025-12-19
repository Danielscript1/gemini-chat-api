import { ResourceNotFoundError } from '../../errors/resource-not-found-error';
import { PrismaMessageRepository } from '../../../repository/prisma-messages-repository';
import {
  GetMessageUseCaseRequest,
  GetMessageUseCaseResponse,
} from './get-message.types';

export class GetMessageUseCase {
  constructor(private messagesRepository: PrismaMessageRepository) {}

  async execute({
    id,
    userId,
  }: GetMessageUseCaseRequest): Promise<GetMessageUseCaseResponse> {
    const message = await this.messagesRepository.findByIdAndUserId(id, userId);

    if (!message) {
      throw new ResourceNotFoundError();
    }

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


