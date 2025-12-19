import { JwtPayload } from 'jsonwebtoken';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      user?: {
        id: string;
        email: string;
        name: string;
      };
    }
  }
}

export interface AuthTokenPayload extends JwtPayload {
  sub?: string;
  userId?: string;
  email: string;
}
