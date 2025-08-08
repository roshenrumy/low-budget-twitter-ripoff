import { IPagination } from '@libs/shared';

export type FindTweetsQueryResult = [
  IPagination,
  {
    id: string;
    content: string;
    userId: string;
    userUsername: string;
    createdAt: Date;
  }[],
];
