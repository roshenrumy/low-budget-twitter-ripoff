import { Query } from '@nestjs/cqrs';
import { GetFeedItemsQueryResult } from '../types/query-results';

export class GetFeedItemsQuery extends Query<GetFeedItemsQueryResult> {
  constructor(
    public readonly userId: string,
    public readonly limit: number,
    public readonly cursor?: string,
  ) {
    super();
  }
}
