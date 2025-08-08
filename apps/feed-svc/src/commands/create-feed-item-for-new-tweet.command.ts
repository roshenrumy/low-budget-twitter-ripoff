import { Command } from '@nestjs/cqrs';

export class CreateFeedItemForNewTweetCommand extends Command<void> {
  constructor(
    public readonly id: string,
    public readonly tweetId: string,
    public readonly content: string,
    public readonly userId: string,
    public readonly userUsername: string,
    public readonly tweetCreatedAt: Date,
  ) {
    super();
  }
}
