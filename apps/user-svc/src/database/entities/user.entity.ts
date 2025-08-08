import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
import { FollowEntity } from './follow.entity';
import { IUser } from '../../interfaces';

@Entity('users')
export class UserEntity implements IUser {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;

  @Index({ unique: true })
  @Column({ name: 'public_id', type: 'uuid' })
  publicId: string;

  @Index({ unique: true })
  @Column({ name: 'internal_id', type: 'uuid' })
  internalId: string;

  @Index({ unique: true })
  @Column({ length: 50 })
  username: string;

  @Index({ unique: true })
  @Column({ length: 255 })
  email: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255 })
  passwordHash: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp with time zone' })
  updatedAt: Date;

  @OneToMany(() => FollowEntity, (f) => f.follower)
  following: FollowEntity[];

  @OneToMany(() => FollowEntity, (f) => f.followee)
  followers: FollowEntity[];
}
