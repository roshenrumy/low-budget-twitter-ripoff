import { Command } from '@nestjs/cqrs';

export class RemoveFeedItemsFromUnfollowedUserCommand extends Command<void> {
  constructor(
    public readonly userId: string,
    public readonly followerId: string,
  ) {
    super();
  }
}
