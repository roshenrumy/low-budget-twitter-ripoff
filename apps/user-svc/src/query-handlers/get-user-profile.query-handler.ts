import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetUserProfileQuery } from '../queries/get-user-profile.query';
import { UserRepositoryContract } from '../database/contracts';
import {
  UserProfileDataDto,
  UserProfileStatsDto,
} from '../dtos/user-profile.response.dto';
import { UserNotFoundException } from '../exceptions/user-not-found.exception';

@QueryHandler(GetUserProfileQuery)
export class GetUserProfileQueryHandler
  implements IQueryHandler<GetUserProfileQuery>
{
  constructor(private readonly userRepository: UserRepositoryContract) {}

  async execute(query: GetUserProfileQuery): Promise<UserProfileDataDto> {
    const user = await this.userRepository.findUserByPublicId(
      query.userPublicId,
    );

    if (!user) {
      throw new UserNotFoundException('id', query.userPublicId);
    }

    const [followingCount, followerCount] = await Promise.all([
      this.userRepository.getFollowingCount(query.userPublicId),
      this.userRepository.getFollowerCount(query.userPublicId),
    ]);

    const stats = new UserProfileStatsDto();
    stats.followingCount = followingCount;
    stats.followerCount = followerCount;

    const profile = new UserProfileDataDto();
    profile.publicId = user.publicId;
    profile.username = user.username;
    profile.email = user.email;
    profile.stats = stats;

    return profile;
  }
}
