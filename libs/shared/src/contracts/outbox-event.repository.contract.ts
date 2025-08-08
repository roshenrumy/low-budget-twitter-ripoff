import { EntityManager } from 'typeorm';

export interface IOutboxEvent {
  id: number;
  eventId: string;
  eventType: string;
  aggregateId: string;
  aggregateType: string;
  payload: Record<string, unknown>;
  createdAt: Date;
  publishedAt?: Date;
}

export abstract class OutboxEventRepositoryContract {
  abstract createOutboxEvent(
    newOutboxEvent: Pick<
      IOutboxEvent,
      'eventId' | 'eventType' | 'aggregateId' | 'aggregateType' | 'payload'
    >,
    mgr?: EntityManager,
  ): Promise<IOutboxEvent>;

  abstract findUnpublishedEvents(limit: number): Promise<IOutboxEvent[]>;

  abstract markAsPublished(internalId: string): Promise<void>;
}
