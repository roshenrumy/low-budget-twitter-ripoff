export interface IFollow {
  id: number;
  internalId: string;
  followerId: number;
  followeeId: number;
  followedAt: Date;
  updatedAt: Date;
}
