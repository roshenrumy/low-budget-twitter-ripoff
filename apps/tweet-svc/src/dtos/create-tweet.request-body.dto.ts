import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTweetRequestBodyDto {
  @IsNotEmpty()
  @IsString()
  content: string;
}
