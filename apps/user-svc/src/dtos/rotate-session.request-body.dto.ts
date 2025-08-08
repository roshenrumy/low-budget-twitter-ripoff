import { IsNotEmpty, IsString } from 'class-validator';

export class RotateSessionRequestBodyDto {
  @IsNotEmpty()
  @IsString()
  refreshToken: string;
}
