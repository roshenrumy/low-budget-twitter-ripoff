import { Command } from '@nestjs/cqrs';

export class RemoveFollowerCommand extends Command<void> {
  public constructor(
    public readonly userId: string,
    public readonly followerId: string,
  ) {
    super();
  }
}
