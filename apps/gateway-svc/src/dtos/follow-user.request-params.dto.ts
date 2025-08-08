import { IsNotEmpty, IsUUID } from 'class-validator';

export class FollowUserRequestParamsDto {
  @IsNotEmpty()
  @IsUUID()
  followUserId: string;
}
