import { EventsHandler, IEventHandler, CommandBus } from '@nestjs/cqrs';
import { UserFollowedEvent } from '../events';
import { Logger } from '@nestjs/common';
import {
  CreateFeedItemsForNewFollowerCommand,
  CreateFollowerCommand,
} from '../commands';

@EventsHandler(UserFollowedEvent)
export class UserFollowedEventHandler
  implements IEventHandler<UserFollowedEvent>
{
  private readonly logger = new Logger(UserFollowedEventHandler.name);

  constructor(private readonly commandBus: CommandBus) {}

  async handle(event: UserFollowedEvent): Promise<void> {
    await this.commandBus.execute(
      new CreateFollowerCommand(event.followeeId, event.followerId),
    );
    await this.commandBus.execute(
      new CreateFeedItemsForNewFollowerCommand(
        event.followeeId,
        event.followerId,
      ),
    );

    this.logger.log(
      `Processed follow: ${event.followerId} -> ${event.followeeId}`,
    );
  }
}
