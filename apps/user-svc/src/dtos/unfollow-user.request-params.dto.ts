import { IsString, IsNotEmpty } from 'class-validator';

export class UnfollowUserRequestParamsDto {
  @IsString()
  @IsNotEmpty()
  followeeId: string;
}
