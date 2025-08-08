import { EventsHandler, IEventHandler, CommandBus } from '@nestjs/cqrs';
import { TweetCreatedEvent } from '../events';
import { Logger } from '@nestjs/common';
import { CreateFeedItemForNewTweetCommand } from '../commands/create-feed-item-for-new-tweet.command';

@EventsHandler(TweetCreatedEvent)
export class TweetCreatedEventHandler
  implements IEventHandler<TweetCreatedEvent>
{
  private readonly logger = new Logger(TweetCreatedEventHandler.name);

  constructor(private readonly commandBus: CommandBus) {}

  async handle(event: TweetCreatedEvent): Promise<void> {
    await this.commandBus.execute(
      new CreateFeedItemForNewTweetCommand(
        event.id,
        event.tweetId,
        event.content,
        event.userId,
        event.userUsername,
        event.tweetCreatedAt,
      ),
    );
  }
}
