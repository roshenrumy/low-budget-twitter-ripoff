import { IsDate, IsNotEmpty, IsUUID } from 'class-validator';

export class FollowEventPayload {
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
  followedAt: Date;
}
