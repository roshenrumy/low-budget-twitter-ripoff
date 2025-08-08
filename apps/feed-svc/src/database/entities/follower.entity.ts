import {
  Entity,
  PrimaryColumn,
  CreateDateColumn,
  PrimaryGeneratedColumn,
  Index,
  Column,
} from 'typeorm';

@Entity('followers')
export class FollowerEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column({ name: 'internal_id', type: 'uuid' })
  internalId: string;

  @PrimaryColumn({ name: 'user_id', type: 'uuid' })
  userId: string;

  @PrimaryColumn({ name: 'follower_id', type: 'uuid' })
  followerId: string;

  @CreateDateColumn({ name: 'followed_at', type: 'timestamptz' })
  followedAt: Date;
}
