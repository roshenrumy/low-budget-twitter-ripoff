export type EventType = {
  internalId: string;
  eventType: string;
  aggregateId?: string | null;
  payload: Record<string, unknown>;
};
