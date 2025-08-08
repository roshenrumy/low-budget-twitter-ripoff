import { MetaDto } from '@libs/shared';

export class UnfollowUserDataDto {
  followeePublicId: string;
  unfollowedAt: Date;
}

export class UnfollowUserResponseDto {
  data: UnfollowUserDataDto;
  meta: MetaDto;
}
