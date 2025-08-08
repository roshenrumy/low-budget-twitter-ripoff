import { Inject, Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import type { JWTConfigType, JwtPayload } from '../types';

@Injectable()
export class RefreshTokenValidatorService {
  constructor(
    private readonly nestJwt: NestJwtService,
    @Inject('JWT_CONFIG') private readonly jwtConfig: JWTConfigType,
  ) {}

  async verifyRefreshToken(token: string): Promise<JwtPayload> {
    return this.nestJwt.verifyAsync(token, {
      secret: this.jwtConfig.refreshTokenSecret,
    });
  }
}
