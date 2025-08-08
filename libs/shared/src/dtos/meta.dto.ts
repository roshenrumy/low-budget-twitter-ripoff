import { IMeta } from '../interfaces/response.interface';
import { PaginationDto } from './pagination.dto';

export class MetaDto implements IMeta {
  requestId: string | null;
  timestamp: Date;
  service: string;
  pagination?: PaginationDto;
}
