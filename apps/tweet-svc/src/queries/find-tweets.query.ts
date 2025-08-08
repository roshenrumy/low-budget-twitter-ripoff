import { Query } from '@nestjs/cqrs';
import { FindTweetsQueryResult } from '../types/query-results';

export class FindTweetsQuery extends Query<FindTweetsQueryResult> {
  constructor(
    public readonly userId: string,
    public readonly limit: number,
    public readonly cursor?: string,
  ) {
    super();
  }
}
