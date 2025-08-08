import { IsNotEmpty, IsUUID } from 'class-validator';

export class UnfollowUserRequestParamsDto {
  @IsNotEmpty()
  @IsUUID()
  followUserId: string;
}
