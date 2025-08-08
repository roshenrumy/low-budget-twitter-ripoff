import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { SvcProxyClientService } from './services';
import { AuthGuard } from './guards/auth.guard';
import type { ModifiedRequest, RequestWithUser } from './types';
import { REQUEST_CONFIG } from './constants';
import { FollowUserRequestParamsDto } from './dtos';

@Controller()
export class GatewaySvcController {
  constructor(private readonly microserviceProxy: SvcProxyClientService) {}

  @Post('auth/register')
  async registerUser(@Body() body: unknown, @Req() request: ModifiedRequest) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.registerUser,
      undefined,
      body,
      request,
    );
  }

  @Post('auth/login')
  async loginUser(@Body() body: unknown, @Req() request: ModifiedRequest) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.loginUser,
      undefined,
      body,
      request,
    );
  }

  @Post('auth/refresh')
  @UseGuards(AuthGuard)
  async refreshSession(@Body() body: unknown, @Req() request: RequestWithUser) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.refreshSession,
      undefined,
      body,
      request,
    );
  }

  @Get('users/me')
  @UseGuards(AuthGuard)
  async getUserProfile(@Req() request: RequestWithUser) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.getLoggedInUserDetails,
      undefined,
      undefined,
      request,
    );
  }

  @Post('users/:followUserId/viewer-follow')
  @UseGuards(AuthGuard)
  async followUser(
    @Param() params: FollowUserRequestParamsDto,
    @Req() request: RequestWithUser,
  ) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.followUser(params.followUserId),
      undefined,
      undefined,
      request,
    );
  }

  @Post('users/:followUserId/viewer-unfollow')
  @UseGuards(AuthGuard)
  async unfollowUser(
    @Param() params: FollowUserRequestParamsDto,
    @Req() request: RequestWithUser,
  ) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.unfollowUser(params.followUserId),
      undefined,
      undefined,
      request,
    );
  }

  @Post('tweets')
  @UseGuards(AuthGuard)
  async createTweet(@Body() body: unknown, @Req() request: RequestWithUser) {
    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.createTweet,
      undefined,
      body,
      request,
    );
  }

  @Get('feed-items')
  @UseGuards(AuthGuard)
  async getFeed(
    @Query() query: Record<string, string>,
    @Req() request: RequestWithUser,
  ) {
    const queryString = new URLSearchParams(query).toString();

    return this.microserviceProxy.forwardRequest(
      REQUEST_CONFIG.getFeed,
      queryString,
      undefined,
      request,
    );
  }
}
