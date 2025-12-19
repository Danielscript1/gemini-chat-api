export interface LoginUseCaseRequest {
  email: string;
  password: string;
}

export interface LoginUseCaseResponse {
  user: {
    id: string;
    name: string;
    email: string;
  };
  token: string;
}