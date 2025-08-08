import { Controller, Get, Logger, Query } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import {
  CreateTweetEventPayloadDto,
  FollowEventPayload,
  GetFeedItemsQueryDto,
  UnfollowEventPayload,
} from './dtos';
import {
  UserIdentifiers,
  UserIdentifierHeadersDto,
  RequestId,
} from '@libs/shared';
import { FeedUsecaseService } from './feed.usecase.svc';
import { FeedResponseDto } from './dtos/feed.response.dto';
import {
  TWEET_CREATED_EVENT_TYPE,
  USER_FOLLOWED_EVENT_TYPE,
  USER_UNFOLLOWED_EVENT_TYPE,
} from '@libs/shared/constants';

@Controller('feed-items')
export class FeedSvcController {
  private readonly logger = new Logger(FeedSvcController.name);

  constructor(private readonly feedUsecase: FeedUsecaseService) {}

  @Get()
  async getFeedItems(
    @RequestId() requestId: string,
    @UserIdentifiers() user: UserIdentifierHeadersDto,
    @Query() query: GetFeedItemsQueryDto,
  ): Promise<FeedResponseDto> {
    return await this.feedUsecase.getFeedItems(
      user.userId,
      query.limit,
      query.cursor,
      requestId,
    );
  }

  @EventPattern(TWEET_CREATED_EVENT_TYPE)
  async handleTweetCreated(@Payload() data: CreateTweetEventPayloadDto) {
    this.logger.log(
      `handleTweetCreated() - Handling tweet created event for tweet ID: ${JSON.stringify(data)}`,
    );
    await this.feedUsecase.handleTweetCreated(data);
  }

  @EventPattern(USER_FOLLOWED_EVENT_TYPE)
  async handleUserFollowed(@Payload() data: FollowEventPayload) {
    await this.feedUsecase.handleUserFollowed(data);
  }

  @EventPattern(USER_UNFOLLOWED_EVENT_TYPE)
  async handleUserUnfollowed(@Payload() data: UnfollowEventPayload) {
    await this.feedUsecase.handleUserUnfollowed(data);
  }
}
