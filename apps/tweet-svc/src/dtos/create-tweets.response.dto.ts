import { IResponse, MetaDto } from '@libs/shared';

export class CreateTweetDataDto {
  id: string;
}

export class CreateTweetResponseDto implements IResponse<CreateTweetDataDto> {
  readonly ok = true;
  data: CreateTweetDataDto;
  meta: MetaDto;
}
