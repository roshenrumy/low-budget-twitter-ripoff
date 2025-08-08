import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UnfollowUserCommand } from '../commands';
import {
  UserRepositoryContract,
  FollowRepositoryContract,
} from '../database/contracts';
import { TransactionRunnerService } from '@libs/shared/services';
import { randomUUID } from 'crypto';
import { UnfollowUserCommandResultType } from '../types/command-results';
import {
  UserNotFoundException,
  CannotFollowSelfException,
  NotFollowingException,
} from '../exceptions';
import { USER_UNFOLLOWED_EVENT_TYPE } from '@libs/shared/constants';
import { OutboxEventRepositoryContract } from '@libs/shared/contracts';

@CommandHandler(UnfollowUserCommand)
export class UnfollowUserCommandHandler
  implements ICommandHandler<UnfollowUserCommand>
{
  public constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly followRepository: FollowRepositoryContract,
    private readonly outboxEventRepository: OutboxEventRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(
    command: UnfollowUserCommand,
  ): Promise<UnfollowUserCommandResultType> {
    const result = await this.transactionRunner.run(async (manager) => {
      if (command.followerPublicId === command.followeePublicId) {
        throw new CannotFollowSelfException();
      }

      const follower = await this.userRepository.findUserByPublicId(
        command.followerPublicId,
        manager,
      );

      if (!follower) {
        throw new UserNotFoundException('publicId', command.followerPublicId);
      }

      const followee = await this.userRepository.findUserByPublicId(
        command.followeePublicId,
        manager,
      );

      if (!followee) {
        throw new UserNotFoundException('publicId', command.followeePublicId);
      }

      const existingFollow = await this.followRepository.findFollowRelation(
        command.followerPublicId,
        command.followeePublicId,
        manager,
      );

      if (!existingFollow) {
        throw new NotFollowingException();
      }

      await this.followRepository.deleteFollow(existingFollow.id, manager);

      const outboxEventId = randomUUID();
      const unfollowedAt = new Date();

      await this.outboxEventRepository.createOutboxEvent(
        {
          eventId: outboxEventId,
          eventType: USER_UNFOLLOWED_EVENT_TYPE,
          aggregateId: follower.publicId,
          aggregateType: 'user',
          payload: {
            followerId: command.followerPublicId,
            followeeId: command.followeePublicId,
            unfollowedAt,
          },
        },
        manager,
      );

      return {
        followeePublicId: command.followeePublicId,
        unfollowedAt: unfollowedAt,
      };
    });

    return result;
  }
}
