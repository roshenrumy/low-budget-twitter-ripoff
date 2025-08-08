import { randomUUID } from 'crypto';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { RegisterUserCommand } from '../commands';
import { UserRepositoryContract } from '../database/contracts';
import { TransactionRunnerService } from '@libs/shared/services';
import { DuplicateUserException } from '../exceptions';
import { RegisterUserCommandResultType } from '../types/command-results';
import { HashingHelperService } from '../services';

@CommandHandler(RegisterUserCommand)
export class RegisterUserCommandHandler
  implements ICommandHandler<RegisterUserCommand>
{
  public constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
    private readonly hashingHelper: HashingHelperService,
  ) {}

  async execute(
    command: RegisterUserCommand,
  ): Promise<RegisterUserCommandResultType> {
    const user = await this.transactionRunner.run(async (manager) => {
      const existingUser = await this.userRepository.findUserByUsernameOrEmail(
        command.username,
        command.email,
      );

      if (existingUser) {
        const hasDuplicateUsername = existingUser.username === command.username;

        throw new DuplicateUserException(
          hasDuplicateUsername ? 'username' : 'email',
          hasDuplicateUsername ? command.username : command.email,
        );
      }

      const passwordHash = await this.hashingHelper.hash(command.password);

      const newUser = await this.userRepository.createUser(
        {
          publicId: randomUUID(),
          internalId: randomUUID(),
          username: command.username,
          email: command.email,
          passwordHash,
        },
        manager,
      );

      return newUser;
    });

    return {
      id: user.publicId,
    };
  }
}
