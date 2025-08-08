import { Type } from 'class-transformer';
import {
  IsArray,
  IsDate,
  IsNotEmpty,
  IsString,
  IsUUID,
  ValidateNested,
} from 'class-validator';

export class FindTweetsDataItemDto {
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsNotEmpty()
  @IsUUID()
  userId: string;

  @IsNotEmpty()
  @IsString()
  userUsername: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  createdAt: Date;
}

export class FindTweetsResponseDto {
  @IsArray()
  @Type(() => FindTweetsDataItemDto)
  @ValidateNested({ each: true })
  data: FindTweetsDataItemDto[];
}
