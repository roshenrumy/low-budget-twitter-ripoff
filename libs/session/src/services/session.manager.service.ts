import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { MODULE_OPTIONS_TOKEN } from '../session.module.definition';
import type { ModuleOptions } from '../types';

@Injectable()
export class SessionManagerService {
  private readonly logger = new Logger(SessionManagerService.name);

  public constructor(
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @Inject(MODULE_OPTIONS_TOKEN) private readonly options: ModuleOptions,
  ) {}

  public async getCurrentSessionId(userId: string): Promise<string | null> {
    try {
      this.logger.log(
        `getSessionByUserId() - Fetching session for userId: ${userId}`,
      );

      const sessionId = await this.cacheManager.get<string>(
        `session:${userId}`,
      );

      this.logger.log(
        `getSessionByUserId() - Session for userId ${userId} fetched successfully: ${sessionId}`,
      );

      return sessionId ?? null;
    } catch (error) {
      this.logger.error(
        `getSessionByUserId() - Failed to fetch session for userId ${userId}`,
        error,
      );
      return null;
    }
  }

  public async setCurrentSessionId(
    userId: string,
    sessionId: string,
  ): Promise<void> {
    try {
      this.logger.log(
        `setCurrentSessionId() - Setting session for userId: ${userId} with sessionId: ${sessionId}`,
      );

      await this.cacheManager.set(
        `session:${userId}`,
        sessionId,
        this.options.ttlInSeconds * 1000,
      );
    } catch (error) {
      this.logger.error(
        `setCurrentSessionId() - Failed to set session for userId ${userId} with sessionId ${sessionId}`,
        error,
      );
    }
  }

  public async clearCurrentSessionId(userId: string): Promise<void> {
    try {
      this.logger.log(
        `clearCurrentSessionId() - Clearing session for userId: ${userId}`,
      );

      await this.cacheManager.del(`session:${userId}`);
    } catch (error) {
      this.logger.error(
        `clearCurrentSessionId() - Failed to clear session for userId ${userId}`,
        error,
      );
    }
  }
}
