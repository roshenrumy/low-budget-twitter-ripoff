import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { FeedSvcController } from './feed-svc.controller';
import { FeedSvcService } from './feed-svc.service';
import { FeedUsecaseService } from './feed.usecase.svc';
import { DatabaseModule } from './database/database.module';
import {
  CreateFeedItemForNewTweetCommandHandler,
  CreateFeedItemsForNewFollowerCommandHandler,
  CreateFollowCommandHandler,
  RemoveFeedItemsFromUnfollowedUserCommandHandler,
  RemoveFollowerCommandHandler,
} from './command-handler';
import { GetFeedItemsQueryHandler } from './query-handlers';
import {
  UserFollowedEventHandler,
  UserUnfollowedEventHandler,
} from './event-handlers';
import configuration from './configuration';
import { Configuration, SvcBaseUrlType } from './types';
import { HttpModule } from '@nestjs/axios';
import { TweetSvcClientService } from './services';
import { TweetCreatedEventHandler } from './event-handlers';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/feed-svc/.env',
      load: [configuration],
    }),
    HttpModule,
    CqrsModule,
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
  ],
  controllers: [FeedSvcController],
  providers: [
    {
      provide: 'SVC_BASE_URLS',
      useFactory(configService: ConfigService<Configuration>): SvcBaseUrlType {
        return {
          tweetServiceBaseUrl:
            configService.getOrThrow<Configuration['svcs']>('svcs').tweetSvc
              .baseUrl,
        };
      },
      inject: [ConfigService],
    },
    FeedSvcService,
    FeedUsecaseService,
    TweetSvcClientService,
    CreateFeedItemForNewTweetCommandHandler,
    CreateFollowCommandHandler,
    CreateFeedItemsForNewFollowerCommandHandler,
    RemoveFollowerCommandHandler,
    RemoveFeedItemsFromUnfollowedUserCommandHandler,
    GetFeedItemsQueryHandler,
    TweetCreatedEventHandler,
    UserFollowedEventHandler,
    UserUnfollowedEventHandler,
  ],
})
export class FeedSvcModule {}
