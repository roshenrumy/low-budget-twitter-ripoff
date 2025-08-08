import { MetaDto } from '@libs/shared';
import { IResponse } from '@libs/shared/interfaces';

export class FindTweetsDataItemDto {
  id: string;
  content: string;
  userId: string;
  userUsername: string;
  createdAt: Date;
}

export class FindTweetsResponseDto
  implements IResponse<FindTweetsDataItemDto[]>
{
  readonly ok = true;
  data: FindTweetsDataItemDto[];
  meta: MetaDto;
}
