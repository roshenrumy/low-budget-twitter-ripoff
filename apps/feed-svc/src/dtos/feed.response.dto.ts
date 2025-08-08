import { MetaDto } from '@libs/shared';
import { IResponse } from '@libs/shared/interfaces';

export class FeedDataItemDto {
  id: string;
  tweetId: string;
  content: string;
  authorId: string;
  authorUsername: string;
  tweetCreatedAt: Date;
  addedToFeedAt: Date;
}

export class FeedResponseDto implements IResponse<FeedDataItemDto[]> {
  readonly ok = true;
  data: FeedDataItemDto[];
  meta: MetaDto;
}
