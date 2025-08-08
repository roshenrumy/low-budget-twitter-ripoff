import { CommandBus, QueryBus } from '@nestjs/cqrs';

import { RegisterUserCommand } from './commands/register-user.command';
import {
  RegisterUserDataDto,
  RegisterUserResponseDto,
} from './dtos/register-user.response.dto';
import { Injectable } from '@nestjs/common';
import {
  LoginUserDataDto,
  LoginUserResponseDto,
} from './dtos/login-user.response.dto';
import { LoginUserCommand } from './commands/login-user.command';
import {
  RotateSessionDataDto,
  RotateSessionResponseDto,
} from './dtos/rotate-session.response.dto';
import { RotateSessionCommand } from './commands/rotate-session.command';
import { GetUserProfileQuery } from './queries/get-user-profile.query';
import {
  UserProfileResponseDto,
  UserProfileDataDto,
} from './dtos/user-profile.response.dto';
import { FollowUserCommand } from './commands/follow-user.command';
import { UnfollowUserCommand } from './commands/unfollow-user.command';
import {
  FollowUserDataDto,
  FollowUserResponseDto,
} from './dtos/follow-user.response.dto';
import {
  UnfollowUserDataDto,
  UnfollowUserResponseDto,
} from './dtos/unfollow-user.response.dto';
import { MetaDto } from '@libs/shared';

@Injectable()
export class UserUsecaseService {
  public constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  public async registerUser(
    username: string,
    email: string,
    password: string,
    requestId: string,
  ): Promise<RegisterUserResponseDto> {
    const command = new RegisterUserCommand(username, email, password);

    const { id } = await this.commandBus.execute(command);

    const data = new RegisterUserDataDto();
    data.id = id;

    const response = new RegisterUserResponseDto();
    response.data = data;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    return response;
  }

  public async loginUser(
    username: string,
    password: string,
    requestId: string,
  ): Promise<LoginUserResponseDto> {
    const command = new LoginUserCommand(username, password);

    const { accessToken, refreshToken, tokenType, expiresIn, sessionId } =
      await this.commandBus.execute(command);

    const response = new LoginUserResponseDto();

    response.data = new LoginUserDataDto();
    response.data.accessToken = accessToken;
    response.data.refreshToken = refreshToken;
    response.data.expiresIn = expiresIn;
    response.data.tokenType = tokenType;
    response.data.sessionId = sessionId;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    return response;
  }

  public async rotateSession(
    oldRefreshToken: string,
    oldSessionId: string,
    requestId: string,
  ): Promise<RotateSessionResponseDto> {
    const command = new RotateSessionCommand(oldRefreshToken, oldSessionId);

    const { accessToken, refreshToken, tokenType, expiresIn, sessionId } =
      await this.commandBus.execute(command);

    const response = new RotateSessionResponseDto();

    response.data = new RotateSessionDataDto();
    response.data.accessToken = accessToken;
    response.data.refreshToken = refreshToken;
    response.data.expiresIn = expiresIn;
    response.data.tokenType = tokenType;
    response.data.sessionId = sessionId;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    return response;
  }

  public async getUserProfile(
    publicId: string,
    requestId: string,
  ): Promise<UserProfileResponseDto> {
    const query = new GetUserProfileQuery(publicId);

    const userProfileData = await this.queryBus.execute<
      GetUserProfileQuery,
      UserProfileDataDto
    >(query);

    const response = new UserProfileResponseDto();
    response.ok = true;
    response.data = userProfileData;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    return response;
  }

  public async followUser(
    followerPublicId: string,
    followeePublicId: string,
    requestId: string,
  ): Promise<FollowUserResponseDto> {
    const command = new FollowUserCommand(followerPublicId, followeePublicId);

    const result = await this.commandBus.execute(command);

    const data = new FollowUserDataDto();
    data.id = result.followId;
    data.followeePublicId = result.followeePublicId;
    data.followedAt = result.followedAt;

    const response = new FollowUserResponseDto();
    response.data = data;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    return response;
  }

  public async unfollowUser(
    followerPublicId: string,
    followeePublicId: string,
    requestId: string,
  ): Promise<UnfollowUserResponseDto> {
    const command = new UnfollowUserCommand(followerPublicId, followeePublicId);

    const result = await this.commandBus.execute(command);

    const data = new UnfollowUserDataDto();
    data.followeePublicId = result.followeePublicId;
    data.unfollowedAt = result.unfollowedAt;

    const response = new UnfollowUserResponseDto();
    response.data = data;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    return response;
  }
}
