export interface SendMessagePayload {
  content: string;
  role?: 'USER' | 'ASSISTANT';
  userId: string;
}

export interface MessageResponse {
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
}
