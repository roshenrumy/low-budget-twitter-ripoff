import { IPagination } from '@libs/shared';

export type GetFeedItemsQueryResult = [
  IPagination,
  {
    id: string;
    tweetId: string;
    content: string;
    authorId: string;
    authorUsername: string;
    tweetCreatedAt: Date;
    addedToFeedAt: Date;
  }[],
];
