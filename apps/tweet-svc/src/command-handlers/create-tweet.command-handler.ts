import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { randomUUID } from 'crypto';
import { CreateTweetCommand } from '../commands';
import { TweetRepositoryContract } from '../database/contracts';
import { CreateTweetCommandResultType } from '../types/command-results';
import { TWEET_CREATED_EVENT_TYPE } from '@libs/shared/constants';
import { OutboxEventRepositoryContract } from '@libs/shared/contracts';
import { TransactionRunnerService } from '@libs/shared/services';

@CommandHandler(CreateTweetCommand)
export class CreateTweetCommandHandler
  implements ICommandHandler<CreateTweetCommand>
{
  public constructor(
    private readonly tweetRepository: TweetRepositoryContract,
    private readonly outboxEventRepository: OutboxEventRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(
    command: CreateTweetCommand,
  ): Promise<CreateTweetCommandResultType> {
    const tweet = await this.transactionRunner.run(async (manager) => {
      const newTweet = await this.tweetRepository.createTweet(
        {
          publicId: randomUUID(),
          internalId: randomUUID(),
          content: command.content,
          userId: command.userPublicId,
          userUsername: command.userUsername,
        },
        manager,
      );

      const eventId = randomUUID();

      await this.outboxEventRepository.createOutboxEvent(
        {
          eventId,
          eventType: TWEET_CREATED_EVENT_TYPE,
          aggregateId: newTweet.internalId,
          aggregateType: 'tweet',
          payload: {
            id: eventId,
            tweetId: newTweet.publicId,
            content: newTweet.content,
            authorId: newTweet.userId,
            authorUserName: newTweet.userUsername,
            createdAt: newTweet.createdAt,
          },
        },
        manager,
      );

      return newTweet;
    });

    return {
      id: tweet.publicId,
    };
  }
}
