import { IFollow } from './follow.interface';

export interface IUser {
  id: number;
  publicId: string;
  internalId: string;
  username: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
  updatedAt: Date;
  following: IFollow[];
  followers: IFollow[];
}
