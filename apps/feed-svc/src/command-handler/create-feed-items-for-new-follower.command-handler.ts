import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateFeedItemsForNewFollowerCommand } from '../commands/create-feed-items-for-new-follower.command';
import { FeedItemRepositoryContract } from '../database/contracts';
import { Logger } from '@nestjs/common';
import { TweetSvcClientService } from '../services';
import { randomUUID } from 'crypto';
import { IFeedItem } from '../interfaces';
import { TransactionRunnerService } from '@libs/shared/services';

@CommandHandler(CreateFeedItemsForNewFollowerCommand)
export class CreateFeedItemsForNewFollowerCommandHandler
  implements ICommandHandler<CreateFeedItemsForNewFollowerCommand>
{
  private readonly logger = new Logger(
    CreateFeedItemsForNewFollowerCommandHandler.name,
  );
  public constructor(
    private readonly tweetSvcClient: TweetSvcClientService,
    private readonly feedItemRepository: FeedItemRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(command: CreateFeedItemsForNewFollowerCommand): Promise<void> {
    await this.transactionRunner.run(async (manager) => {
      const recentTweets = await this.tweetSvcClient.getRecentTweetsByUserId(
        command.userId,
        50,
      );

      this.logger.log(`execute() - recentTweets: ${recentTweets.data.length}`);

      if (recentTweets.data.length === 0) {
        this.logger.log(
          `execute() - No recent tweets found for userId: ${command.userId}`,
        );
        return;
      }

      const feedItems: Pick<
        IFeedItem,
        | 'publicId'
        | 'internalId'
        | 'authorId'
        | 'authorUsername'
        | 'ownerId'
        | 'tweetId'
        | 'tweetContent'
        | 'tweetCreatedAt'
      >[] = recentTweets.data.map((tweet) => ({
        publicId: randomUUID(),
        internalId: randomUUID(),
        authorId: tweet.userId,
        authorUsername: tweet.userUsername,
        ownerId: command.followerId,
        tweetId: tweet.id,
        tweetContent: tweet.content,
        tweetCreatedAt: tweet.createdAt,
      }));

      await this.feedItemRepository.createFeedItems(feedItems, manager);
    });
  }
}
