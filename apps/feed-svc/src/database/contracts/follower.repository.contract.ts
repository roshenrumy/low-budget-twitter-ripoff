import { EntityManager } from 'typeorm';
import { IFollower } from '../../interfaces/follower.interface';

export abstract class FollowerRepositoryContract {
  abstract createFollower(
    data: Pick<
      IFollower,
      'internalId' | 'userId' | 'followerId' | 'followedAt'
    >,
    mgr: EntityManager,
  ): Promise<IFollower>;

  abstract deleteFollower(
    userId: string,
    followerId: string,
    mgr: EntityManager,
  ): Promise<void>;

  abstract findFollowersByUserId(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<IFollower[]>;
}
