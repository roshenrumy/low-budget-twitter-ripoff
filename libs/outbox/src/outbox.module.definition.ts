import { ConfigurableModuleBuilder } from '@nestjs/common';
import { ModuleOptions } from './types';

export const {
  ConfigurableModuleClass: OutboxConfigurableModuleDefinition,
  MODULE_OPTIONS_TOKEN,
  ASYNC_OPTIONS_TYPE,
} = new ConfigurableModuleBuilder<ModuleOptions>().build();
