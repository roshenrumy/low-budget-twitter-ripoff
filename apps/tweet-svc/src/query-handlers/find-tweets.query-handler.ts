import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { TweetRepositoryContract } from '../database/contracts';
import { FindTweetsQuery } from '../queries';
import { FindTweetsQueryResult } from '../types/query-results';
import { InvalidCursorException } from '@libs/shared/exceptions';

@QueryHandler(FindTweetsQuery)
export class FindTweetsQueryHandler implements IQueryHandler<FindTweetsQuery> {
  public constructor(
    private readonly tweetRepository: TweetRepositoryContract,
  ) {}

  async execute(query: FindTweetsQuery): Promise<FindTweetsQueryResult> {
    const beforeDate = new Date(query.cursor || Date.now());

    if (isNaN(beforeDate.getTime())) {
      throw new InvalidCursorException(query.cursor as string);
    }

    const [paginationData, tweets] =
      await this.tweetRepository.findTweetsByUser(
        query.userId,
        query.limit,
        beforeDate,
      );

    const mappedTweets = tweets.map((tweet) => ({
      id: tweet.publicId,
      content: tweet.content,
      userId: tweet.userId,
      userUsername: tweet.userUsername,
      createdAt: tweet.createdAt,
    }));

    return [paginationData, mappedTweets];
  }
}
