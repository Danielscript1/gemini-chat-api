import { PrismaMessageRepository } from '../../repository/prisma-messages-repository';
import { CreateMessageUseCase } from '../message/create-message/create-message';

export function makeCreateMessageUseCase() {
  const messagesRepository = new PrismaMessageRepository();
  const createMessageUseCase = new CreateMessageUseCase(messagesRepository);

  return createMessageUseCase;
}


