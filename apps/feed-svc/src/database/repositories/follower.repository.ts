import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, EntityManager } from 'typeorm';
import { FollowerRepositoryContract } from '../contracts';
import { FollowerEntity } from '../entities';
import { IFollower } from '../../interfaces';

export class FollowerRepository implements FollowerRepositoryContract {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(FollowerEntity)
    private readonly followerRepository: Repository<FollowerEntity>,
  ) {}

  async createFollower(
    newFollower: Pick<IFollower, 'userId' | 'followerId' | 'followedAt'>,
    mgr: EntityManager,
  ): Promise<IFollower> {
    const follower = mgr.create(FollowerEntity, newFollower);

    const savedFollower = await mgr.save(follower);

    return savedFollower;
  }

  async deleteFollower(
    userId: string,
    followerId: string,
    mgr: EntityManager,
  ): Promise<void> {
    await mgr.delete(FollowerEntity, {
      userId,
      followerId,
    });
  }

  async findFollowersByUserId(
    userId: string,
    mgr?: EntityManager,
  ): Promise<IFollower[]> {
    const repository = mgr
      ? mgr.getRepository(FollowerEntity)
      : this.followerRepository;

    return repository.find({
      where: {
        userId,
      },
    });
  }
}
