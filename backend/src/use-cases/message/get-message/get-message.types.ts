export interface GetMessageUseCaseRequest {
  id: string;
  userId: string;
}

export interface GetMessageUseCaseResponse {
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


