import { DynamicModule, Module } from '@nestjs/common';
import {
  ASYNC_OPTIONS_TYPE,
  MODULE_OPTIONS_TOKEN,
} from './database.module.definition';
import { DatabaseConfigModule } from './database.config.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModuleOptions } from './types';
import { FeedItemEntity, FollowerEntity } from './entities';
import {
  FeedItemRepositoryContract,
  FollowerRepositoryContract,
} from './contracts';
import { FeedItemRepository, FollowerRepository } from './repositories';

import {
  PaginationHelperService,
  TransactionRunnerService,
} from '@libs/shared/services';
import { OutboxEventRepository } from 'libs/shared/repositories';
import { OutboxEventEntity } from '@libs/shared/entities';
import { OutboxEventRepositoryContract } from '@libs/shared/contracts';

@Module({
  providers: [],
})
export class DatabaseModule {
  static registerAsync(options: typeof ASYNC_OPTIONS_TYPE): DynamicModule {
    const ConfigModule = DatabaseConfigModule.registerAsync(options);

    return {
      module: DatabaseModule,
      imports: [
        ConfigModule,
        TypeOrmModule.forRootAsync({
          imports: [ConfigModule],
          inject: [MODULE_OPTIONS_TOKEN],
          useFactory(moduleOptions: ModuleOptions) {
            return {
              type: 'postgres',
              host: moduleOptions.host,
              port: moduleOptions.port,
              database: moduleOptions.name,
              username: moduleOptions.username,
              password: moduleOptions.password,
              entities: [OutboxEventEntity, FeedItemEntity, FollowerEntity],
            };
          },
        }),
        TypeOrmModule.forFeature([
          OutboxEventEntity,
          FeedItemEntity,
          FollowerEntity,
        ]),
      ],
      providers: [
        {
          provide: OutboxEventRepositoryContract,
          useClass: OutboxEventRepository,
        },
        {
          provide: FeedItemRepositoryContract,
          useClass: FeedItemRepository,
        },
        {
          provide: FollowerRepositoryContract,
          useClass: FollowerRepository,
        },
        TransactionRunnerService,
        PaginationHelperService,
      ],
      exports: [
        OutboxEventRepositoryContract,
        FeedItemRepositoryContract,
        FollowerRepositoryContract,
        TransactionRunnerService,
      ],
    };
  }
}
