import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { HttpModule } from '@nestjs/axios';
import { GatewaySvcController } from './gateway-svc.controller';
import { GatewaySvcService } from './gateway-svc.service';
import { HealthModule } from './health/health.module';
import { SvcProxyClientService, TokenValidatorService } from './services';
import { AuthGuard } from './guards/auth.guard';
import { RequestIdMiddleware } from './middleware/request-id.middleware';
import { configuration } from './configuration';
import { Configuration, SvcBaseUrlType } from './types';
import { SessionModule } from '@lib/session';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: 'apps/gateway-svc/.env',
      load: [configuration],
    }),
    JwtModule.register({
      global: true,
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
    HttpModule,
    HealthModule,
  ],
  controllers: [GatewaySvcController],
  providers: [
    {
      provide: 'JWT_SECRET',
      useFactory(configService: ConfigService<Configuration>): string {
        return configService.getOrThrow<Configuration['auth']>('auth')
          .accessTokenSecret;
      },
      inject: [ConfigService],
    },
    {
      provide: 'SVC_BASE_URLS',
      useFactory(configService: ConfigService<Configuration>): SvcBaseUrlType {
        return {
          userServiceBaseUrl:
            configService.getOrThrow<Configuration['svcs']>('svcs').userSvc
              .baseUrl,
          tweetServiceBaseUrl:
            configService.getOrThrow<Configuration['svcs']>('svcs').tweetSvc
              .baseUrl,
          feedServiceBaseUrl:
            configService.getOrThrow<Configuration['svcs']>('svcs').feedSvc
              .baseUrl,
        };
      },
      inject: [ConfigService],
    },
    GatewaySvcService,
    SvcProxyClientService,
    TokenValidatorService,
    AuthGuard,
  ],
})
export class GatewaySvcModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes('*');
  }
}
