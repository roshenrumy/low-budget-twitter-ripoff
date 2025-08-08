import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  Unique,
  Check,
  Index,
  UpdateDateColumn,
} from 'typeorm';
import { UserEntity } from './user.entity';
import { IFollow } from '../../interfaces';

@Entity({ name: 'followers' })
@Unique(['followerId', 'followeeId'])
@Check(`"follower_id" <> "followee_id"`)
export class FollowEntity implements IFollow {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;

  @Index({ unique: true })
  @Column({ name: 'internal_id', type: 'uuid' })
  internalId: string;

  @Column({ name: 'follower_id', type: 'int' })
  @Index()
  followerId: number;

  @Column({ name: 'followee_id', type: 'int' })
  @Index()
  followeeId: number;

  @ManyToOne(() => UserEntity, (u) => u.following, {
    onDelete: 'CASCADE',
    eager: false,
  })
  @JoinColumn({ name: 'follower_id', referencedColumnName: 'id' })
  follower: UserEntity;

  @ManyToOne(() => UserEntity, (u) => u.followers, {
    onDelete: 'CASCADE',
    eager: false,
  })
  @JoinColumn({ name: 'followee_id', referencedColumnName: 'id' })
  followee: UserEntity;

  @CreateDateColumn({ name: 'followed_at', type: 'timestamptz' })
  followedAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;
}
