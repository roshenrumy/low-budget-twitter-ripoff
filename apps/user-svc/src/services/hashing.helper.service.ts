import { genSalt, hash, compare } from 'bcrypt';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class HashingHelperService {
  public constructor(
    @Inject('SALT_ROUNDS') private readonly saltRounds: number,
  ) {}

  public async hash(hashedStr: string): Promise<string> {
    const salt = await genSalt(this.saltRounds);
    return hash(hashedStr, salt);
  }

  public async compare(
    originalStr: string,
    hashedStr: string,
  ): Promise<boolean> {
    return compare(originalStr, hashedStr);
  }
}
