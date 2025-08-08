import { CacheModule } from '@nestjs/cache-manager';
import { DynamicModule, Module } from '@nestjs/common';
import { SessionConfigModule } from './session.config.module';
import {
  ASYNC_OPTIONS_TYPE,
  MODULE_OPTIONS_TOKEN,
} from './session.module.definition';
import { ModuleOptions } from './types';
import { createKeyv } from '@keyv/redis';
import { SessionManagerService } from './services';

@Module({
  providers: [],
  exports: [],
})
export class SessionModule {
  static registerAsync(options: typeof ASYNC_OPTIONS_TYPE): DynamicModule {
    const ConfigModule = SessionConfigModule.registerAsync(options);

    return {
      module: SessionModule,
      providers: [SessionManagerService],
      imports: [
        ConfigModule,
        CacheModule.registerAsync({
          imports: [ConfigModule],
          inject: [MODULE_OPTIONS_TOKEN],
          useFactory(moduleOptions: ModuleOptions) {
            return {
              stores: [
                createKeyv(
                  `redis://${moduleOptions.host}:${moduleOptions.port}`,
                ),
              ],
            };
          },
        }),
      ],
      exports: [SessionManagerService],
    };
  }
}
