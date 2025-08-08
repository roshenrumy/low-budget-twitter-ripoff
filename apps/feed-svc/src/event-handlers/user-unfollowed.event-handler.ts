import { EventsHandler, IEventHandler, CommandBus } from '@nestjs/cqrs';
import {
  RemoveFeedItemsFromUnfollowedUserCommand,
  RemoveFollowerCommand,
} from '../commands';
import { Logger } from '@nestjs/common';
import { UserUnfollowedEvent } from '../events';

@EventsHandler(UserUnfollowedEvent)
export class UserUnfollowedEventHandler
  implements IEventHandler<UserUnfollowedEvent>
{
  private readonly logger = new Logger(UserUnfollowedEventHandler.name);

  constructor(private readonly commandBus: CommandBus) {}

  async handle(event: UserUnfollowedEvent): Promise<void> {
    await this.commandBus.execute(
      new RemoveFollowerCommand(event.followeeId, event.followerId),
    );

    await this.commandBus.execute(
      new RemoveFeedItemsFromUnfollowedUserCommand(
        event.followeeId,
        event.followerId,
      ),
    );

    this.logger.log(
      `Processed unfollow: ${event.followerId} -> ${event.followeeId}`,
    );
  }
}
