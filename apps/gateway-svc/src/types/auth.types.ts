import { Request } from 'express';

export interface JwtPayload {
  sub: number; // User ID (publicId)
  username: string;
  email: string;
  sessionId: string;
  iat?: number;
  exp?: number;
}

export interface AuthenticatedUser {
  userId: string;
  username: string;
  sessionId: string;
}

export interface ModifiedRequest extends Request {
  requestId: string;
}

export interface RequestWithUser extends ModifiedRequest {
  user: AuthenticatedUser;
}
