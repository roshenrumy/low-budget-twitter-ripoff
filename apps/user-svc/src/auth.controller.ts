import { Body, Controller, Post, UseFilters } from '@nestjs/common';
import { RegisterUserRequestBodyDto } from './dtos/register-user.request-body.dto';
import { UserUsecaseService } from './user.usecase.svc';
import { AllExceptionFilter } from './exception-filters/all-exception.filter';
import { LoginUserRequestBodyDto } from './dtos/login-user.request-body.dto';
import { RotateSessionRequestBodyDto } from './dtos/rotate-session.request-body.dto';
import { RequestId, SessionId } from '@libs/shared';

@Controller('auth')
@UseFilters(AllExceptionFilter)
export class AuthController {
  constructor(private readonly usecase: UserUsecaseService) {}

  @Post('register')
  async registerUser(
    @RequestId() requestId: string,
    @Body() body: RegisterUserRequestBodyDto,
  ) {
    const response = await this.usecase.registerUser(
      body.username,
      body.email,
      body.password,
      requestId,
    );

    return response;
  }

  @Post('login')
  async loginUser(
    @RequestId() requestId: string,
    @Body() body: LoginUserRequestBodyDto,
  ) {
    const response = await this.usecase.loginUser(
      body.username,
      body.password,
      requestId,
    );

    return response;
  }

  @Post('refresh')
  async rotateSession(
    @RequestId() requestId: string,
    @SessionId() sessionId: string,
    @Body() body: RotateSessionRequestBodyDto,
  ) {
    const response = await this.usecase.rotateSession(
      body.refreshToken,
      sessionId,
      requestId,
    );

    return response;
  }
}
