export interface ListMessagesUseCaseRequest {
  userId: string;
}

export interface ListMessagesUseCaseResponse {
  messages: Array<{
    id: string;
    content: string;
    role: string;
    userId: string;
    createdAt: Date;
    user: {
      id: string;
      name: string;
      email: string;
    };
  }>;
}


