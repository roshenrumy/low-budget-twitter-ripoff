import {
  createParamDecorator,
  ExecutionContext,
  BadRequestException,
} from '@nestjs/common';
import { Request } from 'express';
import { validate as isUuid } from 'uuid';

export const SessionId = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const reqId = ctx.switchToHttp().getRequest<Request>().headers[
      'x-session-id'
    ] as string | undefined;

    if (!reqId || !isUuid(reqId)) {
      throw new BadRequestException('x-session-id header is required');
    }
    return reqId;
  },
);
