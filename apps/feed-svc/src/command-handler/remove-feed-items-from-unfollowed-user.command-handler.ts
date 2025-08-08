import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { RemoveFeedItemsFromUnfollowedUserCommand } from '../commands';
import { FeedItemRepositoryContract } from '../database/contracts';
import { TransactionRunnerService } from '@libs/shared/services';

@CommandHandler(RemoveFeedItemsFromUnfollowedUserCommand)
export class RemoveFeedItemsFromUnfollowedUserCommandHandler
  implements ICommandHandler<RemoveFeedItemsFromUnfollowedUserCommand>
{
  constructor(
    private readonly feedItemRepository: FeedItemRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(
    command: RemoveFeedItemsFromUnfollowedUserCommand,
  ): Promise<void> {
    await this.transactionRunner.run(async (manager) => {
      await this.feedItemRepository.removeFeedItemsByUnFollowedAuthor(
        command.userId,
        command.followerId,
        manager,
      );
    });
  }
}
