import { Command } from '@nestjs/cqrs';
import { UnfollowUserCommandResultType } from '../types/command-results';

export class UnfollowUserCommand extends Command<UnfollowUserCommandResultType> {
  constructor(
    public readonly followerPublicId: string,
    public readonly followeePublicId: string,
  ) {
    super();
  }
}
