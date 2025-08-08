import { EntityManager } from 'typeorm';
import { IFollow } from '../../interfaces';

export abstract class FollowRepositoryContract {
  abstract findFollowRelation(
    followerPublicId: string,
    followeePublicId: string,
    mgr?: EntityManager,
  ): Promise<IFollow | null>;

  abstract createFollow(
    follow: Pick<IFollow, 'internalId' | 'followerId' | 'followeeId'>,
    mgr: EntityManager,
  ): Promise<IFollow>;

  abstract deleteFollow(followId: number, mgr: EntityManager): Promise<void>;

  abstract getFollowerCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number>;

  abstract getFollowingCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number>;
}
