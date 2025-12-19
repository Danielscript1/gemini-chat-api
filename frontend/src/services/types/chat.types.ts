export interface Message {
  id: string;
  text: string;
  senderId: string;
  role?: string;
  createdAt: string;
  sender: {
    id: string;
    name: string;
    email: string;
  };
}
