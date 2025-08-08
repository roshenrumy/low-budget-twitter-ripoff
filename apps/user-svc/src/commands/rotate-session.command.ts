import { Command } from '@nestjs/cqrs';
import { RotateSessionCommandResultType } from '../types/command-results';

export class RotateSessionCommand extends Command<RotateSessionCommandResultType> {
  public constructor(
    public readonly refreshToken: string,
    public readonly sessionId: string,
  ) {
    super();
  }
}
