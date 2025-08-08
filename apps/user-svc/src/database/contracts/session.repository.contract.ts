import { EntityManager } from 'typeorm';
import { ISession } from '../../interfaces/session.interface';

export abstract class SessionRepositoryContract {
  abstract findSessionByPublicId(
    publicId: string,
    mgr?: EntityManager,
  ): Promise<ISession | null>;

  abstract createSession(
    publicId: string,
    internalId: string,
    userId: number,
    refreshTokenHash: string,
    expiresAt: Date,
    mgr?: EntityManager,
  ): Promise<ISession>;

  abstract revokeSession(sessionId: number, mgr?: EntityManager): Promise<void>;
}
