import {
  IOutboxEvent,
  OutboxEventRepositoryContract,
} from '@libs/shared/contracts';
import { OutboxEventEntity } from '@libs/shared/entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, EntityManager, IsNull } from 'typeorm';

export class OutboxEventRepository extends OutboxEventRepositoryContract {
  constructor(
    @InjectRepository(OutboxEventEntity)
    private readonly outboxEventRepository: Repository<OutboxEventEntity>,
  ) {
    super();
  }

  async createOutboxEvent(
    newOutboxEvent: Pick<
      IOutboxEvent,
      'eventId' | 'eventType' | 'aggregateId' | 'aggregateType' | 'payload'
    >,
    mgr?: EntityManager,
  ): Promise<IOutboxEvent> {
    const outboxEvent = new OutboxEventEntity();
    outboxEvent.eventId = newOutboxEvent.eventId;
    outboxEvent.eventType = newOutboxEvent.eventType;
    outboxEvent.aggregateId = newOutboxEvent.aggregateId;
    outboxEvent.aggregateType = newOutboxEvent.aggregateType;
    outboxEvent.payload = newOutboxEvent.payload;

    if (mgr) {
      return mgr.save(outboxEvent);
    }

    return this.outboxEventRepository.save(outboxEvent);
  }

  async findUnpublishedEvents(limit: number): Promise<IOutboxEvent[]> {
    return this.outboxEventRepository.find({
      where: { publishedAt: IsNull() },
      order: { createdAt: 'ASC' },
      take: limit,
    });
  }

  async markAsPublished(internalId: string): Promise<void> {
    await this.outboxEventRepository.update(
      { id: parseInt(internalId) },
      { publishedAt: new Date() },
    );
  }
}
