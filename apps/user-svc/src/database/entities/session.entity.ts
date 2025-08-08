import { Entity } from 'typeorm';
import { ISession } from '../../interfaces/session.interface';
import {
  Column,
  CreateDateColumn,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'sessions' })
export class SessionEntity implements ISession {
  @PrimaryGeneratedColumn('increment', { type: 'int' })
  id: number;

  @Index({ unique: true })
  @Column({ name: 'public_id', type: 'uuid' })
  publicId: string;

  @Index({ unique: true })
  @Column({ name: 'internal_id', type: 'uuid' })
  internalId: string;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @Column({ name: 'refresh_token_hash', type: 'varchar', length: 255 })
  refreshTokenHash: string;

  @Column({ name: 'expires_at', type: 'timestamp with time zone' })
  expiresAt: Date;

  @Column({
    name: 'revoked_at',
    type: 'timestamp with time zone',
    nullable: true,
  })
  revokedAt: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp with time zone' })
  updatedAt: Date;
}
