export class UserUnfollowedEvent {
  constructor(
    public readonly id: string,
    public readonly followerId: string,
    public readonly followeeId: string,
    public readonly timestamp: Date = new Date(),
  ) {}
}
