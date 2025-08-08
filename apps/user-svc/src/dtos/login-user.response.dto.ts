import { MetaDto } from '@libs/shared';
import { IResponse } from '@libs/shared/interfaces';

export class LoginUserDataDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  sessionId: string;
}

export class LoginUserResponseDto implements IResponse<LoginUserDataDto> {
  readonly ok = true;
  data: LoginUserDataDto;
  meta: MetaDto;
}
