import { IsDate, IsNotEmpty, IsUUID } from 'class-validator';

export class UnfollowEventPayload {
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @IsNotEmpty()
  @IsUUID()
  followerId: string;

  @IsNotEmpty()
  @IsUUID()
  followeeId: string;

  @IsNotEmpty()
  @IsDate()
  unfollowedAt: Date;
}
