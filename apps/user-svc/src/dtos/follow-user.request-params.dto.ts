import { IsString, IsNotEmpty } from 'class-validator';

export class FollowUserRequestParamsDto {
  @IsString()
  @IsNotEmpty()
  followeeId: string;
}
