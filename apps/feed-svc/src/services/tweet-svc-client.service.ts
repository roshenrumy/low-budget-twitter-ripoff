import { HttpService } from '@nestjs/axios';
import { Inject, Injectable, Logger } from '@nestjs/common';
import type { SvcBaseUrlType } from '../types';
import { FindTweetsResponseDto } from '../dtos';
import { firstValueFrom } from 'rxjs';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class TweetSvcClientService {
  private readonly logger = new Logger(TweetSvcClientService.name);

  constructor(
    @Inject('SVC_BASE_URLS') private readonly svcBaseUrls: SvcBaseUrlType,
    private readonly httpService: HttpService,
  ) {}

  async getRecentTweetsByUserId(
    userId: string,
    limit: number,
  ): Promise<FindTweetsResponseDto> {
    try {
      const result = await firstValueFrom(
        this.httpService.request({
          method: 'GET',
          url: `${this.svcBaseUrls.tweetServiceBaseUrl}/tweets?userId=${userId}`,
          params: { limit },
        }),
      );

      const data = plainToInstance(FindTweetsResponseDto, result.data, {
        enableImplicitConversion: true,
      });

      return data;
    } catch (error) {
      this.logger.error(
        `getRecentTweetsByUserId() - Error fetching tweets for user ${userId}: ${(error as Error).message}`,
      );
      throw error;
    }
  }
}
