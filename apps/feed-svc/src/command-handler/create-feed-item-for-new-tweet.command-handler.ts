import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { randomUUID } from 'crypto';
import {
  FeedItemRepositoryContract,
  FollowerRepositoryContract,
} from '../database/contracts';
import { Logger } from '@nestjs/common';
import { CreateFeedItemForNewTweetCommand } from '../commands';
import { TransactionRunnerService } from '@libs/shared/services';

@CommandHandler(CreateFeedItemForNewTweetCommand)
export class CreateFeedItemForNewTweetCommandHandler
  implements ICommandHandler<CreateFeedItemForNewTweetCommand>
{
  private readonly logger = new Logger(
    CreateFeedItemForNewTweetCommandHandler.name,
  );

  public constructor(
    private readonly feedItemRepository: FeedItemRepositoryContract,
    private readonly followerRepository: FollowerRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(command: CreateFeedItemForNewTweetCommand): Promise<void> {
    await this.transactionRunner.run(async (manager) => {
      const followers = await this.followerRepository.findFollowersByUserId(
        command.userId,
        manager,
      );

      const allUserIds = [
        command.userId,
        ...followers.map((f) => f.followerId),
      ];

      for (const ownerUserPublicId of allUserIds) {
        const feedItemPublicId = randomUUID();
        const feedItemInternalId = randomUUID();

        await this.feedItemRepository.createFeedItem(
          {
            publicId: feedItemPublicId,
            internalId: feedItemInternalId,
            tweetId: command.tweetId,
            ownerId: ownerUserPublicId,
            tweetContent: command.content,
            authorId: command.userId,
            authorUsername: command.userUsername,
            tweetCreatedAt: command.tweetCreatedAt,
          },
          manager,
        );
      }
    });
  }
}
