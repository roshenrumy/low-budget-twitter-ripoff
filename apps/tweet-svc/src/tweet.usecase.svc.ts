import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateTweetCommand } from './commands/create-tweet.command';
import { Injectable } from '@nestjs/common';
import { FindTweetsQuery } from './queries';
import {
  CreateTweetDataDto,
  CreateTweetResponseDto,
  FindTweetsDataItemDto,
  FindTweetsResponseDto,
} from './dtos';
import { MetaDto, PaginationDto } from '@libs/shared';

@Injectable()
export class TweetUseCaseService {
  public constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  public async createTweet(
    content: string,
    userPublicId: string,
    userUsername: string,
    requestId: string,
  ): Promise<CreateTweetResponseDto> {
    const command = new CreateTweetCommand(content, userPublicId, userUsername);

    const { id } = await this.commandBus.execute(command);

    const response = new CreateTweetResponseDto();

    response.data = new CreateTweetDataDto();
    response.data.id = id;

    response.meta = new MetaDto();
    response.meta.requestId = requestId;
    response.meta.service = 'TWEET_SVC';

    return response;
  }

  public async findTweets(
    userPublicId: string,
    limit: number,
    cursor: string | undefined,
  ): Promise<FindTweetsResponseDto> {
    const query = new FindTweetsQuery(userPublicId, limit, cursor);
    const [paginationData, tweets] = await this.queryBus.execute(query);

    const response = new FindTweetsResponseDto();
    response.data = tweets.map((tweet) => {
      const dto = new FindTweetsDataItemDto();
      dto.id = tweet.id;
      dto.content = tweet.content;
      dto.userId = tweet.userId;
      dto.userUsername = tweet.userUsername;
      dto.createdAt = tweet.createdAt;

      return dto;
    });

    response.meta = new MetaDto();
    response.meta.requestId = null;
    response.meta.service = 'TWEET_SVC';

    const pagination = new PaginationDto();
    pagination.limit = limit;
    pagination.total = paginationData.total;
    pagination.nextCursor = paginationData.nextCursor;

    response.meta.pagination = pagination;

    return response;
  }
}
