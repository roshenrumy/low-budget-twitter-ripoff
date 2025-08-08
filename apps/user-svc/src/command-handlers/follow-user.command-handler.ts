import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { FollowUserCommand } from '../commands';
import {
  UserRepositoryContract,
  FollowRepositoryContract,
} from '../database/contracts';
import { TransactionRunnerService } from '@libs/shared/services';
import { randomUUID } from 'crypto';
import { FollowUserCommandResultType } from '../types/command-results';
import {
  UserNotFoundException,
  CannotFollowSelfException,
  AlreadyFollowingException,
} from '../exceptions';
import { OutboxEventRepositoryContract } from '@libs/shared/contracts';

@CommandHandler(FollowUserCommand)
export class FollowUserCommandHandler
  implements ICommandHandler<FollowUserCommand>
{
  public constructor(
    private readonly userRepository: UserRepositoryContract,
    private readonly followRepository: FollowRepositoryContract,
    private readonly outboxEventRepository: OutboxEventRepositoryContract,
    private readonly transactionRunner: TransactionRunnerService,
  ) {}

  async execute(
    command: FollowUserCommand,
  ): Promise<FollowUserCommandResultType> {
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

      if (existingFollow) {
        throw new AlreadyFollowingException();
      }

      const follow = await this.followRepository.createFollow(
        {
          internalId: randomUUID(),
          followerId: follower.id,
          followeeId: followee.id,
        },
        manager,
      );

      const outboxEventId = randomUUID();

      await this.outboxEventRepository.createOutboxEvent(
        {
          eventId: outboxEventId,
          eventType: 'user.followed',
          aggregateId: follower.publicId,
          aggregateType: 'user',
          payload: {
            followerId: command.followerPublicId,
            followeeId: command.followeePublicId,
            followedAt: follow.followedAt,
          },
        },
        manager,
      );

      return {
        followId: follow.internalId,
        followeePublicId: command.followeePublicId,
        followedAt: follow.followedAt,
      };
    });

    return result;
  }
}
