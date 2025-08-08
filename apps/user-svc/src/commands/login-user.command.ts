import { Command } from '@nestjs/cqrs';
import { LoginUserCommandResultType } from '../types/command-results';

export class LoginUserCommand extends Command<LoginUserCommandResultType> {
  constructor(
    public readonly username: string,
    public readonly password: string,
  ) {
    super();
  }
}
