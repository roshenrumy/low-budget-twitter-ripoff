import { Body, Controller, Post, Get, UseFilters, Param } from '@nestjs/common';
import { UserUsecaseService } from './user.usecase.svc';
import { AllExceptionFilter } from './exception-filters/all-exception.filter';
import { UserProfileResponseDto } from './dtos/user-profile.response.dto';
import { FollowUserResponseDto } from './dtos/follow-user.response.dto';
import { UnfollowUserResponseDto } from './dtos/unfollow-user.response.dto';
import {
  RequestId,
  UserIdentifierHeadersDto,
  UserIdentifiers,
} from '@libs/shared';
import { FollowUserRequestParamsDto } from './dtos/follow-user.request-params.dto';
import { UnfollowUserRequestParamsDto } from './dtos/unfollow-user.request-params.dto';

@Controller('users')
@UseFilters(AllExceptionFilter)
export class UserController {
  constructor(private readonly usecase: UserUsecaseService) {}

  @Get('me')
  async getUserProfile(
    @RequestId() requestId: string,
    @UserIdentifiers() userIdentifiers: UserIdentifierHeadersDto,
  ): Promise<UserProfileResponseDto> {
    const response = await this.usecase.getUserProfile(
      userIdentifiers.userId,
      requestId,
    );

    return response;
  }

  @Post(':followeeId/viewer-follow')
  async followUser(
    @RequestId() requestId: string,
    @UserIdentifiers() userIdentifiers: UserIdentifierHeadersDto,
    @Param() params: FollowUserRequestParamsDto,
  ): Promise<FollowUserResponseDto> {
    const response = await this.usecase.followUser(
      userIdentifiers.userId,
      params.followeeId,
      requestId,
    );

    return response;
  }

  @Post(':followeeId/viewer-unfollow')
  async unfollowUser(
    @RequestId() requestId: string,
    @UserIdentifiers() userIdentifiers: UserIdentifierHeadersDto,
    @Param() params: UnfollowUserRequestParamsDto,
  ): Promise<UnfollowUserResponseDto> {
    const response = await this.usecase.unfollowUser(
      userIdentifiers.userId,
      params.followeeId,
      requestId,
    );

    return response;
  }
}
