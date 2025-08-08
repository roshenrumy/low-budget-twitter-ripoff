import { EntityManager } from 'typeorm';
import { ITweet } from '../../interfaces';
import { IPagination } from '@libs/shared';

export abstract class TweetRepositoryContract {
  abstract createTweet(
    newTweet: Pick<
      ITweet,
      'publicId' | 'internalId' | 'content' | 'userId' | 'userUsername'
    >,
    mgr: EntityManager,
  ): Promise<ITweet>;

  abstract findTweetsByUser(
    userPublicId: string,
    limit: number,
    before?: Date,
    mgr?: EntityManager,
  ): Promise<[IPagination, ITweet[]]>;
}
