export interface IFeedItem {
  id: number;
  publicId: string;
  internalId: string;
  ownerId: string;
  tweetId: string;
  tweetContent: string;
  authorId: string;
  authorUsername: string;
  tweetCreatedAt: Date;
  createdAt: Date;
}
