import { Module } from '@nestjs/common';
import {
  SessionConfigurableModuleDefinition,
  MODULE_OPTIONS_TOKEN,
} from './session.module.definition';

@Module({
  exports: [MODULE_OPTIONS_TOKEN],
})
export class SessionConfigModule extends SessionConfigurableModuleDefinition {}
