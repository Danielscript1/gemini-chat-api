import { PrismaMessageRepository } from '../../repository/prisma-messages-repository';
import { GetMessageUseCase } from '../message/get-message/get-message';

export function makeGetMessageUseCase() {
  const messagesRepository = new PrismaMessageRepository();
  const getMessageUseCase = new GetMessageUseCase(messagesRepository);

  return getMessageUseCase;
}


