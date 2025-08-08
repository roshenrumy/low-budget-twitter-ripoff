import { IsOptional, IsNumber, IsNotEmpty, IsString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class GetFeedItemsQueryDto {
  @IsOptional()
  @IsString()
  @Transform(
    ({ value }) =>
      typeof value === 'string'
        ? Buffer.from(value, 'base64').toString('utf8')
        : (value as unknown),
    { toClassOnly: true },
  )
  cursor?: string;

  @IsNotEmpty()
  @IsNumber()
  @Type(() => Number)
  limit: number;
}
