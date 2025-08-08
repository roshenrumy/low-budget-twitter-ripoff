import { Inject, Injectable } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { IUser } from '../interfaces';
import type { JWTConfigType, JwtPayload } from '../types';

export type GenerateTokenResultType = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  expiresAt: Date;
  tokenType: string;
};

@Injectable()
export class TokenIssuerService {
  constructor(
    private readonly nestJwt: NestJwtService,
    @Inject('JWT_CONFIG') private readonly jwtConfig: JWTConfigType,
  ) {}

  async generateTokens(
    user: IUser,
    sessionId: string,
  ): Promise<GenerateTokenResultType> {
    const payload: JwtPayload = {
      sub: user.publicId,
      username: user.username,
      email: user.email,
      sessionId,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.nestJwt.signAsync(payload, {
        secret: this.jwtConfig.accessTokenSecret,
        expiresIn: this.jwtConfig.accessTokenExpiration,
      }),
      this.nestJwt.signAsync(payload, {
        secret: this.jwtConfig.refreshTokenSecret,
        expiresIn: this.jwtConfig.refreshTokenExpiration,
      }),
    ]);

    const expiresAt = new Date();

    expiresAt.setSeconds(
      expiresAt.getSeconds() + this.jwtConfig.accessTokenExpiration,
    );

    return {
      accessToken,
      refreshToken,
      expiresIn: this.jwtConfig.accessTokenExpiration,
      expiresAt,
      tokenType: 'Bearer',
    };
  }
}
