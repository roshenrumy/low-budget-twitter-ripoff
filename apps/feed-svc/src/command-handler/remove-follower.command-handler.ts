import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { TransactionRunnerService } from '@libs/shared/services';
import { Logger } from '@nestjs/common';
import { RemoveFollowerCommand } from '../commands';
import { FollowerRepositoryContract } from '../database/contracts';

@CommandHandler(RemoveFollowerCommand)
export class RemoveFollowerCommandHandler
  implements ICommandHandler<RemoveFollowerCommand>
{
  private readonly logger = new Logger(RemoveFollowerCommandHandler.name);
  public constructor(
    private readonly followerRespository: FollowerRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(command: RemoveFollowerCommand): Promise<void> {
    await this.transactionRunner.run(async (manager) => {
      await this.followerRespository.deleteFollower(
        command.userId,
        command.followerId,
        manager,
      );
    });
  }
}
