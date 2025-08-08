import { MetaDto } from '@libs/shared';
import { IResponse } from '@libs/shared/interfaces';

export class RotateSessionDataDto {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
  sessionId: string;
}

export class RotateSessionResponseDto
  implements IResponse<RotateSessionDataDto>
{
  readonly ok = true;
  data: RotateSessionDataDto;
  meta: MetaDto;
}
