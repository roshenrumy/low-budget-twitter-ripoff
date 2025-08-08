import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload, AuthenticatedUser } from '../types/auth.types';

@Injectable()
export class TokenValidatorService {
  constructor(
    @Inject('JWT_SECRET') private readonly jwtSecret: string,
    private readonly jwt: JwtService,
  ) {}

  validateToken(token: string): AuthenticatedUser {
    try {
      console.log('jwt secret', this.jwtSecret);

      const payload = this.jwt.verify<JwtPayload>(token, {
        secret: this.jwtSecret,
      });

      return {
        userId: payload.sub.toString(), // Convert number to string
        username: payload.username,
        sessionId: payload.sessionId,
      };
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  extractTokenFromHeader(authorization: string): string {
    if (!authorization) {
      throw new UnauthorizedException('Authorization header not provided');
    }

    const [type, token] = authorization.split(' ');

    if (type !== 'Bearer' || !token) {
      throw new UnauthorizedException('Invalid authorization header format');
    }

    return token;
  }
}
