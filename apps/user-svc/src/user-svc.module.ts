import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { ScheduleModule } from '@nestjs/schedule';

// import { HealthModule } from './health/health.module';
import { DatabaseModule } from './database/database.module';

import { AuthController } from './auth.controller';
import { UserController } from './user.controller';

import configuration from './configuration';
import { Configuration } from './types';
import { UserUsecaseService } from './user.usecase.svc';
import { CqrsModule } from '@nestjs/cqrs';

import { OutboxModule } from '@libs/outbox';
import {
  HashingHelperService,
  OutboxEventProcessorService,
  RefreshTokenValidatorService,
  TokenIssuerService,
} from './services';
import { SessionModule } from '@lib/session';
import {
  RegisterUserCommandHandler,
  LoginUserCommandHandler,
  FollowUserCommandHandler,
  UnfollowUserCommandHandler,
  RotateSessionCommandHandler,
} from './command-handlers';
import { GetUserByIdQueryHandler } from './query-handlers/get-user-by-id.query-handler';
import { GetUserProfileQueryHandler } from './query-handlers';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/user-svc/.env',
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
    SessionModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory(configService: ConfigService<Configuration>) {
        return {
          host: configService.getOrThrow<Configuration['redis']>('redis').host,
          port: configService.getOrThrow<Configuration['redis']>('redis').port,
          ttlInSeconds:
            configService.getOrThrow<Configuration['auth']>('auth')
              .accessTokenExpiration,
        };
      },
    }),
  ],
  controllers: [AuthController, UserController],
  providers: [
    {
      provide: 'SALT_ROUNDS',
      useFactory(configService: ConfigService<Configuration>) {
        return configService.getOrThrow<Configuration>('saltRounds');
      },
      inject: [ConfigService],
    },
    {
      provide: 'JWT_CONFIG',
      useFactory(configService: ConfigService<Configuration>) {
        return {
          accessTokenSecret:
            configService.getOrThrow<Configuration['auth']>('auth')
              .accessTokenSecret,
          refreshTokenSecret:
            configService.getOrThrow<Configuration['auth']>('auth')
              .refreshTokenSecret,
          accessTokenExpiration:
            configService.getOrThrow<Configuration['auth']>('auth')
              .accessTokenExpiration,
          refreshTokenExpiration:
            configService.getOrThrow<Configuration['auth']>('auth')
              .refreshTokenExpiration,
        };
      },
      inject: [ConfigService],
    },
    HashingHelperService,
    TokenIssuerService,
    RefreshTokenValidatorService,
    RegisterUserCommandHandler,
    LoginUserCommandHandler,
    RotateSessionCommandHandler,
    FollowUserCommandHandler,
    UnfollowUserCommandHandler,
    GetUserByIdQueryHandler,
    GetUserProfileQueryHandler,
    UserUsecaseService,
    OutboxEventProcessorService,
  ],
})
export class UserSvcModule {}
