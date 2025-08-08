import { DynamicModule, Module } from '@nestjs/common';
import { OutboxConfigModule } from './outbox.config.module';
import {
  ASYNC_OPTIONS_TYPE,
  MODULE_OPTIONS_TOKEN,
} from './outbox.module.definition';
import { Redis } from 'ioredis';
import { ModuleOptions } from './types';
import { OutboxEventPublisherService } from './services';

@Module({
  providers: [],
})
export class OutboxModule {
  static registerAsync(options: typeof ASYNC_OPTIONS_TYPE): DynamicModule {
    const ConfigModule = OutboxConfigModule.registerAsync(options);

    return {
      module: OutboxModule,
      imports: [ConfigModule],
      providers: [
        {
          provide: 'REDIS_CLIENT',
          inject: [MODULE_OPTIONS_TOKEN],
          useFactory(moduleOptions: ModuleOptions) {
            return new Redis({
              host: moduleOptions.host,
              port: moduleOptions.port,
            });
          },
        },
        OutboxEventPublisherService,
      ],
      exports: [OutboxEventPublisherService],
    };
  }
}
