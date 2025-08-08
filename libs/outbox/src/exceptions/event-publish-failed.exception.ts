export class EventPublishFailedException extends Error {
  constructor(internalId: string, topic: string) {
    super(`Failed to publish event: ${internalId} to ${topic}`);
    this.name = 'EventPublishFailedException';
  }
}
