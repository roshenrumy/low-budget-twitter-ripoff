import { Command } from '@nestjs/cqrs';

export class CreateFollowerCommand extends Command<void> {
  public constructor(
    public readonly userId: string,
    public readonly followerId: string,
  ) {
    super();
  }
}
