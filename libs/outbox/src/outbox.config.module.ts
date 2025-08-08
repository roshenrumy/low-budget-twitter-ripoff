import { Module } from '@nestjs/common';
import {
  OutboxConfigurableModuleDefinition,
  MODULE_OPTIONS_TOKEN,
} from './outbox.module.definition';

@Module({
  exports: [MODULE_OPTIONS_TOKEN],
})
export class OutboxConfigModule extends OutboxConfigurableModuleDefinition {}
