import { InjectRepository } from '@nestjs/typeorm';
import { TweetRepositoryContract } from '../contracts';
import { TweetEntity } from '../entities';
import { EntityManager, Repository } from 'typeorm';
import { ITweet } from '../../interfaces';
import { Injectable } from '@nestjs/common';
import { IPagination } from '@libs/shared';
import { PaginationHelperService } from '@libs/shared/services';

@Injectable()
export class TweetRepository implements TweetRepositoryContract {
  public constructor(
    @InjectRepository(TweetEntity)
    private readonly tweetRepository: Repository<TweetEntity>,
    private readonly paginationHelper: PaginationHelperService,
  ) {}

  async createTweet(
    newTweet: Pick<
      ITweet,
      'publicId' | 'internalId' | 'content' | 'userId' | 'userUsername'
    >,
    mgr: EntityManager,
  ): Promise<ITweet> {
    const tweet = mgr.create(TweetEntity, newTweet);

    const savedTweet = await mgr.save(tweet);

    return savedTweet;
  }

  async findTweetsByUser(
    userId: string,
    limit: number,
    before?: Date,
    mgr?: EntityManager,
  ): Promise<[IPagination, ITweet[]]> {
    const repo = mgr ? mgr.getRepository(TweetEntity) : this.tweetRepository;

    const paginatedResult = await this.paginationHelper.paginate(
      repo.createQueryBuilder('tweet').where('tweet.userId = :userId', {
        userId,
      }),
      {
        limit,
        cursor: before,
        orderColumn: 'createdAt',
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
}
