import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { LoginUserCommand } from '../commands';
import { UserRepositoryContract } from '../database/contracts';
import { TransactionRunnerService } from '@libs/shared/services';
import { IncorrectUsernameOrPasswordException } from '../exceptions';
import { LoginUserCommandResultType } from '../types/command-results';
import { SessionRepositoryContract } from '../database/contracts';
import { randomUUID } from 'crypto';
import { HashingHelperService, TokenIssuerService } from '../services';
import { SessionManagerService } from '@lib/session/services';

@CommandHandler(LoginUserCommand)
export class LoginUserCommandHandler
  implements ICommandHandler<LoginUserCommand>
{
  public constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly sessionRespository: SessionRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
    private readonly hashingHelper: HashingHelperService,
    private readonly tokenIssuer: TokenIssuerService,
    private readonly sessionManager: SessionManagerService,
  ) {}

  async execute(
    command: LoginUserCommand,
  ): Promise<LoginUserCommandResultType> {
    const result: LoginUserCommandResultType = await this.transactionRunner.run(
      async (manager) => {
        const user = await this.userRepository.findUserByUsernameOrEmail(
          command.username,
          undefined,
          manager,
        );

        if (!user) {
          throw new IncorrectUsernameOrPasswordException();
        }

        const isPasswordValid = await this.hashingHelper.compare(
          command.password,
          user.passwordHash,
        );

        if (!isPasswordValid) {
          throw new IncorrectUsernameOrPasswordException();
        }

        const sessionPublicId = randomUUID();
        const sessionInternalId = randomUUID();

        const { accessToken, refreshToken, expiresIn, expiresAt, tokenType } =
          await this.tokenIssuer.generateTokens(user, sessionPublicId);

        const refreshTokenHash = await this.hashingHelper.hash(refreshToken);

        const session = await this.sessionRespository.createSession(
          sessionPublicId,
          sessionInternalId,
          user.id,
          refreshTokenHash,
          expiresAt,
          manager,
        );

        await this.sessionManager.setCurrentSessionId(
          user.publicId,
          sessionPublicId,
        );

        return {
          accessToken,
          refreshToken,
          expiresIn,
          tokenType,
          sessionId: session.publicId,
        };
      },
    );

    return result;
  }
}
