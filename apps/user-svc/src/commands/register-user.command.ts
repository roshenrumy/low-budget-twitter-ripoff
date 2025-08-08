import { Command } from '@nestjs/cqrs';
import { RegisterUserCommandResultType } from '../types/command-results';

export class RegisterUserCommand extends Command<RegisterUserCommandResultType> {
  constructor(
    public readonly username: string,
    public readonly email: string,
    public readonly password: string,
  ) {
    super();
  }
}
