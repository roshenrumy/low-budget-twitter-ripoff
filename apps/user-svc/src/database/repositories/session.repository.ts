import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SessionEntity } from '../entities/session.entity';
import { EntityManager, Repository } from 'typeorm';
import { SessionRepositoryContract } from '../contracts/session.repository.contract';
import { ISession } from '../../interfaces/session.interface';

@Injectable()
export class SessionRepository implements SessionRepositoryContract {
  constructor(
    @InjectRepository(SessionEntity)
    private readonly sessionRepository: Repository<SessionEntity>,
  ) {}

  async findSessionByPublicId(
    publicId: string,
    mgr?: EntityManager,
  ): Promise<ISession | null> {
    const session = await (mgr || this.sessionRepository.manager).findOne(
      SessionEntity,
      {
        where: { publicId },
      },
    );

    return session;
  }

  createSession(
    publicId: string,
    internalId: string,
    userId: number,
    refreshTokenHash: string,
    expiresAt: Date,
    mgr?: EntityManager,
  ): Promise<ISession> {
    const repository = mgr
      ? mgr.getRepository(SessionEntity)
      : this.sessionRepository;
    const session = repository.create({
      publicId,
      internalId,
      userId,
      refreshTokenHash,
      expiresAt,
    });

    return (mgr || this.sessionRepository.manager).save(session);
  }

  async revokeSession(sessionId: number, mgr?: EntityManager): Promise<void> {
    const manager = mgr || this.sessionRepository.manager;

    await manager.update(
      SessionEntity,
      { id: sessionId },
      { revokedAt: new Date() },
    );
  }
}
