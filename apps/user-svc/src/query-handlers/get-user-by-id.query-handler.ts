import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { UserRepositoryContract } from '../database/contracts';

import { GetUserByIdQuery } from '../queries/get-user-by-id.query';
import { IUser } from '../interfaces';
import { UserNotFoundException } from '../exceptions/user-not-found.exception';

@QueryHandler(GetUserByIdQuery)
export class GetUserByIdQueryHandler
  implements IQueryHandler<GetUserByIdQuery>
{
  public constructor(private readonly userRepository: UserRepositoryContract) {}

  async execute(command: GetUserByIdQuery): Promise<IUser> {
    const user = await this.userRepository.findUserById(command.id);

    if (!user) {
      throw new UserNotFoundException('id', command.id);
    }

    return user;
  }
}
