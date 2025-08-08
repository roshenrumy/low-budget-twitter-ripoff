import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';
import {
  UserNotFoundException,
  AlreadyFollowingException,
  CannotFollowSelfException,
  DuplicateUserException,
  IncorrectUsernameOrPasswordException,
} from '../exceptions';
import { ErrorDto, ErrorResponseDto } from '@libs/shared';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionFilter.name);

  catch(exception: object, host: ArgumentsHost) {
    this.logger.error(exception);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const errorResponse = new ErrorResponseDto();

    let statusCode: number;

    if (exception instanceof UserNotFoundException) {
      statusCode = 404;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Not Found';
      errorResponse.error.message = [exception.message];
    } else if (exception instanceof IncorrectUsernameOrPasswordException) {
      statusCode = 401;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Unauthorized';
      errorResponse.error.message = [exception.message];
    } else if (exception instanceof DuplicateUserException) {
      statusCode = 409;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Conflict';
      errorResponse.error.message = [exception.message];
    } else if (
      exception instanceof AlreadyFollowingException ||
      exception instanceof CannotFollowSelfException
    ) {
      statusCode = 400;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Bad Request';
      errorResponse.error.message = [exception.message];
    } else if (exception instanceof BadRequestException) {
      statusCode = 400;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Bad Request';
      const response = exception.getResponse() as { message: string[] };
      errorResponse.error.message = [response.message].flat();
    } else {
      this.logger.error('Unhandled exception:', exception);
      statusCode = 500;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Internal Server Error';
      errorResponse.error.message = [
        (exception as Error).message ?? 'An unexpected error occurred',
      ];
    }

    response.status(statusCode).json(errorResponse);
  }
}
