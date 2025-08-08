import { DataSource } from 'typeorm';
import { config } from 'dotenv';

import { UserEntity } from './entities/user.entity';
import { FollowEntity } from './entities/follow.entity';
import { SessionEntity } from './entities/session.entity';
import { OutboxEventEntity } from '@libs/shared/entities';

config({
  path: 'apps/user-svc/.env',
});

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  database: process.env.DB_NAME,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  entities: [FollowEntity, OutboxEventEntity, UserEntity, SessionEntity],
  migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
});
