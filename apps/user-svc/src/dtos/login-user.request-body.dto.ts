import { IsNotEmpty, IsString, IsStrongPassword } from 'class-validator';

export class LoginUserRequestBodyDto {
  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsStrongPassword()
  password: string;
}
