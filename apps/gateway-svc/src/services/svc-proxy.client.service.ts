import {
  BadRequestException,
  UnauthorizedException,
  Inject,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { ModifiedRequest, RequestWithUser } from '../types/auth.types';
import type { RequestConfigType, SvcBaseUrlType } from '../types';
import { SuccessResponseDto } from '../dtos';

@Injectable()
export class SvcProxyClientService {
  private readonly logger = new Logger(SvcProxyClientService.name);

  constructor(
    @Inject('SVC_BASE_URLS') private readonly svcBaseUrls: SvcBaseUrlType,
    private readonly http: HttpService,
  ) {}

  async forwardRequest(
    requestConfig: RequestConfigType,
    query: string | undefined,
    body: unknown,
    request: ModifiedRequest,
  ): Promise<unknown> {
    const { service, path, method, successMessage } = requestConfig;

    this.logger.log(
      `forwardRequest() - forwarding request to service: ${service}, method: ${method}, path: ${path}`,
    );

    const serviceUrl = this.getBaseUrl(service);

    this.logger.log(`forwardRequest() - discovered base url ${serviceUrl}`);

    const headers = this.buildHeaders(request);

    this.logger.log(`forwardRequest() - headers`, headers);

    let url: string = `${serviceUrl}${path}`;

    if (query) {
      url += `?${query}`;
    }

    try {
      const response = await firstValueFrom(
        this.http.request({
          method,
          url,
          data: body,
          headers,
        }),
      );

      const successResponse = new SuccessResponseDto();

      successResponse.status = 200;
      successResponse.message = successMessage;
      successResponse.data = response.data as Record<string, unknown>;

      return successResponse;
    } catch (error) {
      this.logger.error(`forwardRequest() - error ${(error as Error).message}`);

      this.handleServiceError(error, service);
    }
  }

  private getBaseUrl(service: 'user' | 'tweet' | 'feed') {
    switch (service) {
      case 'user':
        return this.svcBaseUrls.userServiceBaseUrl;
      case 'feed':
        return this.svcBaseUrls.feedServiceBaseUrl;
      case 'tweet':
        return this.svcBaseUrls.tweetServiceBaseUrl;
      default:
        throw new Error(`Unsupported Service`);
    }
  }

  private doesRequestHaveUser(
    request: ModifiedRequest | RequestWithUser,
  ): request is RequestWithUser {
    return request && 'user' in request && request.user !== undefined;
  }

  private buildHeaders(
    request: ModifiedRequest | RequestWithUser,
  ): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    headers['x-request-id'] = request.requestId;

    if (this.doesRequestHaveUser(request)) {
      headers['x-user-id'] = request.user.userId;
      headers['x-user-username'] = request.user.username;
      headers['x-session-id'] = request.user.sessionId;
    }

    return headers;
  }

  private handleServiceError(error: unknown, service: string): never {
    if (error && typeof error === 'object' && 'response' in error) {
      const axiosError = error as {
        response: { status: number; data?: { message?: string } };
      };

      const errorMessage = 'Service error';
      const statusCode = axiosError.response.status;

      switch (statusCode) {
        case 400:
          throw new BadRequestException({
            message: errorMessage,
            statusCode,
            data: axiosError.response.data,
          });
        case 401:
          throw new UnauthorizedException({
            message: errorMessage,
            statusCode,
            data: axiosError.response.data,
          });
      }

      throw new InternalServerErrorException({
        message: errorMessage,
        statusCode,
        data: axiosError.response.data,
      });
    }

    throw new InternalServerErrorException(
      `${service} service is currently unavailable`,
    );
  }
}
