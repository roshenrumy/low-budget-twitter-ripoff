import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { TweetUseCaseService } from './tweet.usecase.svc';
import { UserIdentifiers } from '@libs/shared/decorators/user-identifiers.decorator';
import { UserIdentifierHeadersDto } from '@libs/shared/dtos';
import {
  CreateTweetRequestBodyDto,
  FindTweetsRequestQueryParamsDto,
} from './dtos';
import { RequestId } from '@libs/shared/decorators';

@Controller('tweets')
export class TweetSvcController {
  constructor(private readonly tweetUseCase: TweetUseCaseService) {}

  @Post()
  public async createTweet(
    @RequestId() requestId: string,
    @UserIdentifiers() userIdentifiers: UserIdentifierHeadersDto,
    @Body() body: CreateTweetRequestBodyDto,
  ) {
    const response = await this.tweetUseCase.createTweet(
      body.content,
      userIdentifiers.userId,
      userIdentifiers.userUserName,
      requestId,
    );

    return response;
  }

  @Get()
  public async findTweets(
    @Query() queryParams: FindTweetsRequestQueryParamsDto,
  ) {
    const response = await this.tweetUseCase.findTweets(
      queryParams.userId,
      queryParams.limit,
      queryParams.cursor,
    );

    return response;
  }
}
