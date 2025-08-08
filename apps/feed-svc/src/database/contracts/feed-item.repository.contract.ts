import { EntityManager } from 'typeorm';
import { IPagination } from '@libs/shared';
import { IFeedItem } from '../../interfaces';

export abstract class FeedItemRepositoryContract {
  abstract createFeedItem(
    feedItem: Pick<
      IFeedItem,
      | 'publicId'
      | 'internalId'
      | 'authorId'
      | 'authorUsername'
      | 'ownerId'
      | 'tweetContent'
      | 'tweetCreatedAt'
      | 'tweetId'
    >,
    mgr?: EntityManager,
  ): Promise<IFeedItem>;

  abstract createFeedItems(
    feedItems: Pick<
      IFeedItem,
      | 'publicId'
      | 'internalId'
      | 'authorId'
      | 'authorUsername'
      | 'ownerId'
      | 'tweetContent'
      | 'tweetCreatedAt'
      | 'tweetId'
    >[],
    mgr: EntityManager,
  ): Promise<void>;

  abstract getFeedItemsForUser(
    userId: string,
    limit: number,
    before?: Date,
    mgr?: EntityManager,
  ): Promise<[IPagination, IFeedItem[]]>;

  abstract removeFeedItemsByUnFollowedAuthor(
    authorId: string,
    ownerId: string,
    mgr?: EntityManager,
  ): Promise<void>;
}
