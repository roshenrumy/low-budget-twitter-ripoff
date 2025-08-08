import { EntityManager } from 'typeorm';
import { IUser } from '../../interfaces';

export abstract class UserRepositoryContract {
  abstract findUserById(id: number, mgr?: EntityManager): Promise<IUser | null>;
  abstract findUserByPublicId(
    publicId: string,
    mgr?: EntityManager,
  ): Promise<IUser | null>;
  abstract findUserByUsernameOrEmail(
    username: string | undefined,
    email: string | undefined,
    mgr?: EntityManager,
  ): Promise<IUser | null>;
  abstract createUser(
    user: Pick<
      IUser,
      'publicId' | 'internalId' | 'username' | 'email' | 'passwordHash'
    >,
    mgr: EntityManager,
  ): Promise<IUser>;
  abstract getFollowingCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number>;
  abstract getFollowerCount(
    userPublicId: string,
    mgr?: EntityManager,
  ): Promise<number>;
}
