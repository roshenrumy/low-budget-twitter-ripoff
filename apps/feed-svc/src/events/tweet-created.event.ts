export class TweetCreatedEvent {
  constructor(
    public readonly id: string,
    public readonly tweetId: string,
    public readonly content: string,
    public readonly userId: string,
    public readonly userUsername: string,
    public readonly tweetCreatedAt: Date,
  ) {}
}
