import { PrismaMessageRepository } from '../../repository/prisma-messages-repository';
import { ListMessagesUseCase } from '../message/list-messages/list-messages';

export function makeListMessagesUseCase() {
  const messagesRepository = new PrismaMessageRepository();
  const listMessagesUseCase = new ListMessagesUseCase(messagesRepository);

  return listMessagesUseCase;
}


