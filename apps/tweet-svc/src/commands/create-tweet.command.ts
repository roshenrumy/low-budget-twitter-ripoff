import { Command } from '@nestjs/cqrs';
import { CreateTweetCommandResultType } from '../types/command-results';

export class CreateTweetCommand extends Command<CreateTweetCommandResultType> {
  constructor(
    public readonly content: string,
    public readonly userPublicId: string,
    public readonly userUsername: string,
  ) {
    super();
  }
}
