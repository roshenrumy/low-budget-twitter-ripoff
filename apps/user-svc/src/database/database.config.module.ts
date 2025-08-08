import { Module } from '@nestjs/common';
import {
  DatabaseConfigurableModuleDefinition,
  MODULE_OPTIONS_TOKEN,
} from './database.module.definition';

@Module({
  exports: [MODULE_OPTIONS_TOKEN],
})
export class DatabaseConfigModule extends DatabaseConfigurableModuleDefinition {}
