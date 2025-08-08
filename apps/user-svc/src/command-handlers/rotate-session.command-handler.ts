import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UserRepositoryContract } from '../database/contracts';
import { TransactionRunnerService } from '@libs/shared/services';
import { SessionRepositoryContract } from '../database/contracts';
import { randomUUID } from 'crypto';
import { RotateSessionCommand } from '../commands/rotate-session.command';
import { RotateSessionCommandResultType } from '../types/command-results';
import { HashingHelperService, TokenIssuerService } from '../services';
import { SessionManagerService } from '@lib/session/services';
import {
  InvalidRefreshTokenException,
  NoSessionFoundException,
  SessionExpiredException,
} from '../exceptions';
import { Logger } from '@nestjs/common';

@CommandHandler(RotateSessionCommand)
export class RotateSessionCommandHandler
  implements ICommandHandler<RotateSessionCommand>
{
  private readonly logger = new Logger(RotateSessionCommandHandler.name);

  public constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly sessionRespository: SessionRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
    private readonly hashingHelper: HashingHelperService,
    private readonly tokenIssuer: TokenIssuerService,
    private readonly sessionManager: SessionManagerService,
  ) {}

  async execute(
    command: RotateSessionCommand,
  ): Promise<RotateSessionCommandResultType> {
    const result: RotateSessionCommandResultType =
      await this.transactionRunner.run(async (manager) => {
        const session = await this.sessionRespository.findSessionByPublicId(
          command.sessionId,
          manager,
        );

        if (!session) {
          this.logger.log(command, 'could not find session');
          throw new NoSessionFoundException();
        }

        const isSessionValid = await this.hashingHelper.compare(
          command.refreshToken,
          session.refreshTokenHash,
        );

        if (!isSessionValid) {
          throw new InvalidRefreshTokenException();
        }

        const hasSessionExpired = session.expiresAt < new Date();

        if (hasSessionExpired) {
          throw new SessionExpiredException();
        }

        const hasSessionBeenRevoked = session.revokedAt !== null;

        if (hasSessionBeenRevoked) {
          throw new Error();
        }

        const user = (await this.userRepository.findUserById(
          session.userId,
          manager,
        ))!;

        const sessionPublicId = randomUUID();
        const sessionInternalId = randomUUID();

        const { accessToken, refreshToken, expiresIn, expiresAt, tokenType } =
          await this.tokenIssuer.generateTokens(user, sessionPublicId);

        const refreshTokenHash = await this.hashingHelper.hash(refreshToken);

        await this.sessionRespository.revokeSession(session.id, manager);

        const newSession = await this.sessionRespository.createSession(
          sessionPublicId,
          sessionInternalId,
          user.id,
          refreshTokenHash,
          expiresAt,
          manager,
        );

        await this.sessionManager.setCurrentSessionId(
          user.publicId,
          newSession.publicId,
        );

        return {
          accessToken,
          refreshToken,
          expiresIn,
          tokenType,
          sessionId: newSession.publicId,
        };
      });

    return result;
  }
}
