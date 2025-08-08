import { IResponse } from '../interfaces/response.interface';
import { ErrorDto } from './error.dto';
import { MetaDto } from './meta.dto';

export class ErrorResponseDto implements IResponse<null> {
  readonly ok = false;
  error: ErrorDto;
  meta: MetaDto;
}
