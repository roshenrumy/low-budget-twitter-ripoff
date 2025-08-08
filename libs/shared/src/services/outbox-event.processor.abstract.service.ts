import { Logger } from '@nestjs/common';
import { OutboxEventPublisherService } from '@libs/outbox/services';
import { OutboxEventRepositoryContract } from '../contracts';

export abstract class OutboxEventProcessorServiceAbstract {
  private readonly batchSize = 100;

  constructor(
    protected readonly logger: Logger,
    private readonly outboxEventPublisher: OutboxEventPublisherService,
    private readonly outboxRepository: OutboxEventRepositoryContract,
  ) {}

  abstract runProcess(): Promise<void>;

  async processOutboxEvents(): Promise<void> {
    try {
      this.logger.log(`processOutboxEvents() - started..`);

      const unpublishedEvents =
        await this.outboxRepository.findUnpublishedEvents(this.batchSize);

      if (unpublishedEvents.length === 0) {
        this.logger.log(
          `processOutboxEvents() - no unpublished events. exiting..`,
        );
        return;
      }

      this.logger.log(
        `Processing ${unpublishedEvents.length} unpublished events`,
      );

      for (const event of unpublishedEvents) {
        try {
          await this.outboxEventPublisher.publish(
            event.eventType,
            event.payload,
            event.eventId,
          );

          await this.outboxRepository.markAsPublished(event.id.toString());

          this.logger.debug(
            `Successfully published event ${event.eventId} of type ${event.eventType}`,
          );
        } catch (error) {
          this.logger.error(
            `Failed to publish event ${event.eventId}: ${(error as Error).message}`,
          );
        }
      }
    } catch (error) {
      this.logger.error(
        `Error processing outbox events: ${(error as Error).message}`,
      );
    }
  }
}
