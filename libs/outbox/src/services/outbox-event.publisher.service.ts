import { Inject, Injectable, Logger } from '@nestjs/common';
import Redis from 'ioredis';
import { EventPublishFailedException } from '../exceptions';

@Injectable()
export class OutboxEventPublisherService {
  private readonly logger = new Logger(OutboxEventPublisherService.name);

  constructor(@Inject('REDIS_CLIENT') private readonly redisPublisher: Redis) {}

  async publish(
    channel: string,
    payload: Record<string, unknown>,
    internalId: string,
  ): Promise<void> {
    this.logger.log(`Publishing event to channel ${channel}`);

    try {
      const payloadStr = JSON.stringify(payload);

      await this.redisPublisher.publish(channel, payloadStr);

      this.logger.log(`Event published successfully: ${payloadStr}`);
    } catch (error) {
      this.logger.error(`Failed to publish event: ${(error as Error).message}`);

      throw new EventPublishFailedException(internalId, channel);
    }
  }
}
