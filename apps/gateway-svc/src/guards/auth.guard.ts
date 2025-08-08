import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { RequestWithUser } from '../types/auth.types';
import { TokenValidatorService } from '../services';
import { SessionManagerService } from '@lib/session/services';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly tokenValidator: TokenValidatorService,
    private readonly sessionManager: SessionManagerService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const authorization = request.headers['authorization'] as string;

    if (!authorization) {
      throw new UnauthorizedException('Authorization header not provided');
    }

    try {
      const token = this.tokenValidator.extractTokenFromHeader(authorization);
      const user = this.tokenValidator.validateToken(token);

      const currentSession = await this.sessionManager.getCurrentSessionId(
        user.userId,
      );

      if (currentSession !== user.sessionId) {
        console.log('currentSession:', currentSession);
        console.log('user.sessionId:', user.sessionId);
        throw new UnauthorizedException('Session expired or invalid');
      }
      request.user = user;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
