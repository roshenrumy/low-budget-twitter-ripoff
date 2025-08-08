import { DynamicModule, Module } from '@nestjs/common';
import {
  ASYNC_OPTIONS_TYPE,
  MODULE_OPTIONS_TOKEN,
} from './database.module.definition';
import { DatabaseConfigModule } from './database.config.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModuleOptions } from './types';
import { FollowEntity, UserEntity, SessionEntity } from './entities';
import {
  UserRepositoryContract,
  SessionRepositoryContract,
  FollowRepositoryContract,
} from './contracts';
import {
  UserRepository,
  SessionRepository,
  FollowRepository,
} from './repositories';
import { OutboxEventRepositoryContract } from '@libs/shared/contracts';
import { OutboxEventEntity } from '@libs/shared/entities';
import { TransactionRunnerService } from '@libs/shared/services';
import { OutboxEventRepository } from 'libs/shared/repositories';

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
              entities: [
                UserEntity,
                FollowEntity,
                SessionEntity,
                OutboxEventEntity,
              ],
            };
          },
        }),
        TypeOrmModule.forFeature([
          UserEntity,
          FollowEntity,
          SessionEntity,
          OutboxEventEntity,
        ]),
      ],
      providers: [
        {
          provide: OutboxEventRepositoryContract,
          useClass: OutboxEventRepository,
        },
        {
          provide: UserRepositoryContract,
          useClass: UserRepository,
        },
        {
          provide: SessionRepositoryContract,
          useClass: SessionRepository,
        },
        {
          provide: FollowRepositoryContract,
          useClass: FollowRepository,
        },
        TransactionRunnerService,
      ],
      exports: [
        OutboxEventRepositoryContract,
        UserRepositoryContract,
        SessionRepositoryContract,
        FollowRepositoryContract,
        TransactionRunnerService,
      ],
    };
  }
}
