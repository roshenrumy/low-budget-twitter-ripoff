export interface IOutboxEvent {
  id: number;
  eventType: string;
  payload: any;
  occuredAt: Date;
  updatedAt: Date;
}
