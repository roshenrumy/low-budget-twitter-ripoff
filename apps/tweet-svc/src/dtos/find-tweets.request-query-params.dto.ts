import { Transform, Type } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';

export class FindTweetsRequestQueryParamsDto {
  @IsNotEmpty()
  @IsString()
  userId: string;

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
