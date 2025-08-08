import { Command } from '@nestjs/cqrs';

export class CreateFeedItemsForNewFollowerCommand extends Command<void> {
  constructor(
    public readonly userId: string,
    public readonly followerId: string,
  ) {
    super();
  }
}
