import { MetaDto } from '@libs/shared';

export class FollowUserDataDto {
  id: string;
  followeePublicId: string;
  followedAt: Date;
}

export class FollowUserResponseDto {
  data: FollowUserDataDto;
  meta: MetaDto;
}
