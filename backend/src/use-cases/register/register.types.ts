export interface RegisterUseCaseRequest {
  name: string;
  email: string;
  password: string;
  document?: string;
  phone?: string;
}

export interface RegisterUseCaseResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
}
