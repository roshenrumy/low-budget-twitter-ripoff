import { IResponse, IMeta } from '@libs/shared';

export class UserProfileStatsDto {
  followingCount: number;
  followerCount: number;
}

export class UserProfileDataDto {
  publicId: string;
  username: string;
  email: string;
  stats: UserProfileStatsDto;
}

export class UserProfileResponseDto implements IResponse<UserProfileDataDto> {
  ok: boolean = true;
  data: UserProfileDataDto;
  meta: IMeta;
}
