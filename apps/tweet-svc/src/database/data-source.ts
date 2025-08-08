import { DataSource } from 'typeorm';
import { config } from 'dotenv';

import { TweetEntity } from './entities';
import { OutboxEventEntity } from '@libs/shared/entities';

config({
  path: 'apps/tweet-svc/.env',
});

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  database: process.env.DB_NAME,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  entities: [TweetEntity, OutboxEventEntity],
  migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
});
