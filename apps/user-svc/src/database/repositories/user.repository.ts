import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { IUser } from '../../interfaces';
import { UserRepositoryContract } from '../contracts/user.repository.contract';
import { UserEntity, FollowEntity } from '../entities';

export class UserRepository implements UserRepositoryContract {
  constructor(
    private dataSource: DataSource,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(FollowEntity)
    private readonly followRepository: Repository<FollowEntity>,
  ) {}

  async findUserById(id: number, mgr?: EntityManager): Promise<IUser | null> {
    if (mgr) {
      return mgr.findOne(UserEntity, {
        where: { id },
      });
    }

    return this.userRepository.findOne({
      where: { id },
    });
  }

  async findUserByPublicId(
    publicId: string,
    mgr?: EntityManager,
  ): Promise<IUser | null> {
    if (mgr) {
      return mgr.findOne(UserEntity, {
        where: { publicId },
      });
    }

    return this.userRepository.findOne({
      where: { publicId },
    });
  }

  async findUserByUsernameOrEmail(
    username: string | undefined,
    email: string | undefined,
    mgr?: EntityManager,
  ): Promise<IUser | null> {
    if (mgr) {
      return mgr.findOne(UserEntity, {
        where: [{ username }, { email }],
      });
    }

    return this.userRepository.findOne({
      where: [{ username }, { email }],
    });
  }

  async createUser(
    user: Pick<IUser, 'publicId' | 'username' | 'email' | 'passwordHash'>,
    mgr: EntityManager,
  ): Promise<IUser> {
    const newUser = mgr.create(UserEntity, user);

    return mgr.save(newUser);
  }

  async getFollowingCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number> {
    if (mgr) {
      return mgr
        .createQueryBuilder(FollowEntity, 'f')
        .innerJoin(UserEntity, 'u', 'u.id = f.followerId')
        .where('u.publicId = :userPublicId', { userPublicId })
        .getCount();
    }

    return this.followRepository
      .createQueryBuilder('f')
      .innerJoin(UserEntity, 'u', 'u.id = f.followerId')
      .where('u.publicId = :userPublicId', { userPublicId })
      .getCount();
  }

  async getFollowerCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number> {
    if (mgr) {
      return mgr
        .createQueryBuilder(FollowEntity, 'f')
        .innerJoin(UserEntity, 'u', 'u.id = f.followeeId')
        .where('u.publicId = :userPublicId', { userPublicId })
        .getCount();
    }

    return this.followRepository
      .createQueryBuilder('f')
      .innerJoin(UserEntity, 'u', 'u.id = f.followeeId')
      .where('u.publicId = :userPublicId', { userPublicId })
      .getCount();
  }
}
