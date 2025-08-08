// src/feed/entities/timeline-item.entity.ts

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';
import { IFeedItem } from '../../interfaces';

@Entity('feed_items')
export class FeedItemEntity implements IFeedItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column({ name: 'public_id', type: 'uuid' })
  publicId: string;

  @Index({ unique: true })
  @Column({ name: 'internal_id', type: 'uuid' })
  internalId: string;

  @Column({ name: 'tweet_id', type: 'uuid' })
  tweetId: string;

  @Index()
  @Column({ name: 'owner_id', type: 'uuid' })
  ownerId: string;

  @Column({ name: 'tweet_content', length: 280 })
  tweetContent: string;

  @Column({ name: 'author_id', type: 'uuid' })
  authorId: string;

  @Column({ name: 'author_username' })
  authorUsername: string;

  @Index()
  @Column({ name: 'tweet_created_at', type: 'timestamptz' })
  tweetCreatedAt: Date;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}
