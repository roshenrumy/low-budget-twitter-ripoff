import { Injectable, Logger } from '@nestjs/common';
import { QueryBus, EventBus } from '@nestjs/cqrs';
import {
  CreateTweetEventPayloadDto,
  FeedDataItemDto,
  FeedResponseDto,
  FollowEventPayload,
  UnfollowEventPayload,
} from './dtos';
import { GetFeedItemsQuery } from './queries';
import {
  TweetCreatedEvent,
  UserFollowedEvent,
  UserUnfollowedEvent,
} from './events';
import { MetaDto, PaginationDto } from '@libs/shared';

@Injectable()
export class FeedUsecaseService {
  private readonly logger = new Logger(FeedUsecaseService.name);

  public constructor(
    private readonly queryBus: QueryBus,
    private readonly eventBus: EventBus,
  ) {}

  public async handleTweetCreated(data: CreateTweetEventPayloadDto) {
    this.logger.log(
      `handleTweetCreated() - Handling tweet created event with ID: ${data.id}`,
    );

    await this.eventBus.publish(
      new TweetCreatedEvent(
        data.id,
        data.tweetId,
        data.content,
        data.authorId,
        data.authorUserName,
        data.createdAt,
      ),
    );

    this.logger.log(`Processed tweet: ${data.tweetId} by ${data.authorId}`);
  }

  public async getFeedItems(
    userId: string,
    limit: number,
    before: string | undefined,
    requestId: string,
  ): Promise<FeedResponseDto> {
    const [paginationData, feedItems] = await this.queryBus.execute(
      new GetFeedItemsQuery(userId, limit, before),
    );

    const dataItems: FeedDataItemDto[] = feedItems.map((item) => {
      const feedDataItem = new FeedDataItemDto();

      feedDataItem.id = item.id;
      feedDataItem.tweetId = item.tweetId;
      feedDataItem.content = item.content;
      feedDataItem.authorId = item.authorId;
      feedDataItem.authorUsername = item.authorUsername;
      feedDataItem.tweetCreatedAt = item.tweetCreatedAt;
      feedDataItem.addedToFeedAt = item.addedToFeedAt;

      return feedDataItem;
    });

    const response = new FeedResponseDto();
    response.data = dataItems;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;

    const pagination = new PaginationDto();
    pagination.limit = limit;
    pagination.total = paginationData.total;
    pagination.nextCursor = paginationData.nextCursor;

    response.meta.pagination = pagination;

    return response;
  }

  public async handleUserFollowed(data: FollowEventPayload): Promise<void> {
    await this.eventBus.publish(
      new UserFollowedEvent(data.id, data.followerId, data.followeeId),
    );
  }

  public async handleUserUnfollowed(data: UnfollowEventPayload): Promise<void> {
    await this.eventBus.publish(
      new UserUnfollowedEvent(data.id, data.followerId, data.followeeId),
    );
  }
}
