import { IsDate, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateTweetEventPayloadDto {
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @IsNotEmpty()
  @IsUUID()
  tweetId: string;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsNotEmpty()
  @IsUUID()
  authorId: string;

  @IsNotEmpty()
  @IsString()
  authorUserName: string;

  @IsNotEmpty()
  @IsDate()
  createdAt: Date;
}
