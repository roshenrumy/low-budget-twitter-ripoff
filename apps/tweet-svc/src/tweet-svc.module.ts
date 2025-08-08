import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ScheduleModule } from '@nestjs/schedule';
import { CqrsModule } from '@nestjs/cqrs';

import { OutboxModule } from '@libs/outbox';
import { DatabaseModule } from './database/database.module';

import { TweetSvcController } from './tweet-svc.controller';

import configuration from './configuration';
import { Configuration } from './types';
import { FindTweetsQueryHandler } from './query-handlers';
import { TweetUseCaseService } from './tweet.usecase.svc';
import { CreateTweetCommandHandler } from './command-handlers';
import { OutboxEventProcessorService } from './services';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/tweet-svc/.env',
      load: [configuration],
    }),
    DatabaseModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory(configService: ConfigService<Configuration>) {
        return {
          host: configService.getOrThrow<Configuration['database']>('database')
            .host,
          port: configService.getOrThrow<Configuration['database']>('database')
            .port,
          name: configService.getOrThrow<Configuration['database']>('database')
            .name,
          username:
            configService.getOrThrow<Configuration['database']>('database')
              .username,
          password:
            configService.getOrThrow<Configuration['database']>('database')
              .password,
        };
      },
    }),
    CqrsModule.forRoot(),
    JwtModule,
    ScheduleModule.forRoot(),
    OutboxModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory(configService: ConfigService<Configuration>) {
        return {
          host: configService.getOrThrow<Configuration['redis']>('redis').host,
          port: configService.getOrThrow<Configuration['redis']>('redis').port,
          channel: 'user-events',
        };
      },
    }),
  ],
  controllers: [TweetSvcController],
  providers: [
    TweetUseCaseService,
    OutboxEventProcessorService,
    FindTweetsQueryHandler,
    CreateTweetCommandHandler,
  ],
})
export class TweetSvcModule {}
