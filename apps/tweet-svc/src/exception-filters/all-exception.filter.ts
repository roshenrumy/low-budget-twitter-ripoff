import { ErrorDto, ErrorResponseDto } from '@libs/shared/dtos';
import { InvalidCursorException } from '@libs/shared/exceptions';
import {
  ArgumentsHost,
  BadRequestException,
  Catch,
  ExceptionFilter,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionFilter.name);

  catch(exception: object, host: ArgumentsHost) {
    this.logger.error(exception);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const errorResponse = new ErrorResponseDto();

    let statusCode: number;

    if (exception instanceof InvalidCursorException) {
      statusCode = 400;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Bad Request';
      errorResponse.error.message = [exception.message];
    } else if (exception instanceof UnauthorizedException) {
      statusCode = 401;

      errorResponse.error = new ErrorDto();
      errorResponse.error.code = 'Unauthorized';
      const response = exception.getResponse() as { message: string[] };
      errorResponse.error.message = [response.message].flat();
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
