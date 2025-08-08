import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { Logger } from '@nestjs/common';
import { CreateFollowerCommand } from '../commands';
import { FollowerRepositoryContract } from '../database/contracts';
import { randomUUID } from 'crypto';
import { TransactionRunnerService } from '@libs/shared/services';

@CommandHandler(CreateFollowerCommand)
export class CreateFollowCommandHandler
  implements ICommandHandler<CreateFollowerCommand>
{
  private readonly logger = new Logger(CreateFollowCommandHandler.name);
  public constructor(
    private readonly followerRespository: FollowerRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(command: CreateFollowerCommand): Promise<void> {
    await this.transactionRunner.run(async (manager) => {
      await this.followerRespository.createFollower(
        {
          internalId: randomUUID(),
          userId: command.userId,
          followerId: command.followerId,
          followedAt: new Date(),
        },
        manager,
      );
    });
  }
}
