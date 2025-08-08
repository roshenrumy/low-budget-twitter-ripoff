import { Query } from '@nestjs/cqrs';
import { IUser } from '../interfaces';

export class GetUserByIdQuery extends Query<IUser> {
  constructor(public readonly id: number) {
    super();
  }
}
