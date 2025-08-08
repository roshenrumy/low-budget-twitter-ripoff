import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetFeedItemsQuery } from '../queries';
import { FeedItemRepositoryContract } from '../database/contracts';
import { GetFeedItemsQueryResult } from '../types/query-results';
import { InvalidCursorException } from '@libs/shared/exceptions';

@QueryHandler(GetFeedItemsQuery)
export class GetFeedItemsQueryHandler
  implements IQueryHandler<GetFeedItemsQuery>
{
  constructor(
    private readonly feedItemRepository: FeedItemRepositoryContract,
  ) {}

  async execute(query: GetFeedItemsQuery): Promise<GetFeedItemsQueryResult> {
    const beforeDate = new Date(query.cursor || Date.now());

    if (isNaN(beforeDate.getTime())) {
      throw new InvalidCursorException(query.cursor as string);
    }
    const [paginationData, feedItems] =
      await this.feedItemRepository.getFeedItemsForUser(
        query.userId,
        query.limit,
        beforeDate,
      );

    const mappedFeedItems = feedItems.map((item) => ({
      id: item.publicId,
      tweetId: item.tweetId,
      content: item.tweetContent,
      authorId: item.authorId,
      authorUsername: item.authorUsername,
      tweetCreatedAt: item.tweetCreatedAt,
      addedToFeedAt: item.createdAt,
    }));

    return [paginationData, mappedFeedItems];
  }
}
