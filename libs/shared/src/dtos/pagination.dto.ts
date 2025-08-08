import { IPagination } from '../interfaces';

export class PaginationDto implements IPagination {
  limit: number;
  total: number;
  nextCursor: string | null;
}
