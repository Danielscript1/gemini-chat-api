export interface CreateMessageUseCaseRequest {
  content: string;
  role?: 'USER' | 'ASSISTANT';
  userId: string;
}

export interface CreateMessageUseCaseResponse {
  message: {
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
  };
}


