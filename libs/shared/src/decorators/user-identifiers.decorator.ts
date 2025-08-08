import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { validate as isUuid } from 'uuid';
import { UserIdentifierHeadersDto } from '../dtos';

export const UserIdentifiers = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const userId = ctx.switchToHttp().getRequest<Request>().headers[
      'x-user-id'
    ] as string | undefined;

    const userUserName = ctx.switchToHttp().getRequest<Request>().headers[
      'x-user-username'
    ] as string | undefined;

    if (!userId || !isUuid(userId) || !userUserName) {
      throw new UnauthorizedException(
        'x-user-id and x-user-username headers are required',
      );
    }

    const userIdentifierHeaders = new UserIdentifierHeadersDto();

    userIdentifierHeaders.userId = userId;
    userIdentifierHeaders.userUserName = userUserName;

    return userIdentifierHeaders;
  },
);
