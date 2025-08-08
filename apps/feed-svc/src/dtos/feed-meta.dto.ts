import { IMeta } from '@libs/shared/interfaces';

export class FeedMetaDto implements IMeta {
  requestId: string;
  timestamp: Date = new Date();
  service: string = 'feed-svc';
}
