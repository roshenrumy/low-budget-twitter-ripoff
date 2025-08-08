import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { OutboxEventProcessorServiceAbstract } from '@libs/shared/services';
import { OutboxEventPublisherService } from '@libs/outbox/services';
import { OutboxEventRepositoryContract } from '@libs/shared/contracts';

@Injectable()
export class OutboxEventProcessorService
  extends OutboxEventProcessorServiceAbstract
  implements OnModuleInit
{
  constructor(
    outboxEventPublisher: OutboxEventPublisherService,
    outboxRepository: OutboxEventRepositoryContract,
  ) {
    super(
      new Logger(OutboxEventProcessorService.name),
      outboxEventPublisher,
      outboxRepository,
    );
  }

  onModuleInit() {
    this.logger.log('Outbox Event Processor Service initialized');
    void this.processOutboxEvents();
  }

  @Cron(CronExpression.EVERY_5_SECONDS)
  async runProcess(): Promise<void> {
    await this.processOutboxEvents();
  }
}
