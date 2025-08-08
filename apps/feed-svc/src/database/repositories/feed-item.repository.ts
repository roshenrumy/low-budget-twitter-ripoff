import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager } from 'typeorm';
import { FeedItemRepositoryContract } from '../contracts';
import { FeedItemEntity } from '../entities';
import { PaginationHelperService } from '@libs/shared/services';
import { IPagination } from '@libs/shared';
import { IFeedItem } from '../../interfaces';

export class FeedItemRepository implements FeedItemRepositoryContract {
  constructor(
    @InjectRepository(FeedItemEntity)
    private readonly feedItemRepository: Repository<FeedItemEntity>,
    private readonly paginationHelper: PaginationHelperService,
  ) {}

  async createFeedItem(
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
  ): Promise<IFeedItem> {
    const repository = mgr
      ? mgr.getRepository(FeedItemEntity)
      : this.feedItemRepository;

    const newFeedItem = repository.create(feedItem);
    return await repository.save(newFeedItem);
  }

  async createFeedItems(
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
  ): Promise<void> {
    const repository = mgr
      ? mgr.getRepository(FeedItemEntity)
      : this.feedItemRepository;

    await repository.insert(feedItems);
  }

  async getFeedItemsForUser(
    userId: string,
    limit: number,
    before?: Date,
    mgr?: EntityManager,
  ): Promise<[IPagination, IFeedItem[]]> {
    const repository = mgr
      ? mgr.getRepository(FeedItemEntity)
      : this.feedItemRepository;

    const paginatedResult = await this.paginationHelper.paginate(
      repository.createQueryBuilder('feed').where('feed.ownerId = :userId', {
        userId,
      }),
      {
        limit,
        cursor: before,
        orderColumn: 'tweetCreatedAt',
        orderDirection: 'DESC',
      },
    );

    return [
      {
        limit: limit,
        total: paginatedResult.total,
        nextCursor: paginatedResult.nextCursor,
      },
      paginatedResult.data,
    ];
  }

  async removeFeedItemsByUnFollowedAuthor(
    authorId: string,
    ownerId: string,
    mgr?: EntityManager,
  ): Promise<void> {
    const repository = mgr
      ? mgr.getRepository(FeedItemEntity)
      : this.feedItemRepository;

    const deleteConditions = {
      ownerId,
      authorId,
    };

    await repository.delete(deleteConditions);
  }
}
