import { MetaDto } from '@libs/shared';
import { IResponse } from '@libs/shared/interfaces';

export class RegisterUserDataDto {
  id: string;
}

export class RegisterUserResponseDto implements IResponse<RegisterUserDataDto> {
  readonly ok = true;
  data: RegisterUserDataDto;
  meta: MetaDto;
}
