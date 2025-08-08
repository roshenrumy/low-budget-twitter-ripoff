import { Query } from '@nestjs/cqrs';
import { UserProfileDataDto } from '../dtos/user-profile.response.dto';

export class GetUserProfileQuery extends Query<UserProfileDataDto> {
  constructor(public readonly userPublicId: string) {
    super();
  }
}
