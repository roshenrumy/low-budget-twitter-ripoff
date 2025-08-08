import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { IFollow } from '../../interfaces';
import { FollowRepositoryContract } from '../contracts/follow.repository.contract';
import { FollowEntity, UserEntity } from '../entities';
import { Logger } from '@nestjs/common';

export class FollowRepository implements FollowRepositoryContract {
  private readonly logger = new Logger(FollowRepository.name);
  constructor(
    private dataSource: DataSource,
    @InjectRepository(FollowEntity)
    private readonly followRepository: Repository<FollowEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
  ) {}

  async findFollowRelation(
    followerPublicId: string,
    followeePublicId: string,
    mgr?: EntityManager,
  ): Promise<IFollow | null> {
    const repository = mgr
      ? mgr.getRepository(FollowEntity)
      : this.followRepository;

    return repository.findOne({
      where: {
        follower: { publicId: followerPublicId },
        followee: { publicId: followeePublicId },
      },
    });
  }

  async createFollow(
    follow: Pick<IFollow, 'internalId' | 'followerId' | 'followeeId'>,
    mgr: EntityManager,
  ): Promise<IFollow> {
    const newFollow = mgr.create(FollowEntity, follow);

    return mgr.save(FollowEntity, newFollow);
  }

  async deleteFollow(followId: number, mgr: EntityManager): Promise<void> {
    this.logger.log(`deleteFollow() - Deleting follow with ID ${followId}`);

    try {
      const repository = mgr
        ? mgr.getRepository(FollowEntity)
        : this.followRepository;

      await repository.delete({
        id: followId,
      });
    } catch (error) {
      this.logger.error(
        `deleteFollow() - Error deleting follow ${(error as Error).message}`,
      );

      throw error;
    }
  }

  async getFollowerCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number> {
    const repository = mgr
      ? mgr.getRepository(FollowEntity)
      : this.followRepository;

    return repository.count({
      where: {
        followee: { publicId: userPublicId },
      },
    });
  }

  async getFollowingCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number> {
    const repository = mgr
      ? mgr.getRepository(FollowEntity)
      : this.followRepository;

    return repository.count({
      where: {
        follower: { publicId: userPublicId },
      },
    });
  }
}
