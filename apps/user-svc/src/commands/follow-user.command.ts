import { Command } from '@nestjs/cqrs';
import { FollowUserCommandResultType } from '../types/command-results';

export class FollowUserCommand extends Command<FollowUserCommandResultType> {
  constructor(
    public readonly followerPublicId: string,
    public readonly followeePublicId: string,
  ) {
    super();
  }
}
