import { Message, MessageRole } from '@prisma/client';

export interface CreateMessageData {
  content: string;
  role: MessageRole;
  userId: string;
}

export type MessageWithUser = Message & {
  user: {
    id: string;
    name: string;
    email: string;
  };
};