export interface IPaginateOpts<TKey> {
  limit: number;
  cursor?: string | number | Date;
  orderColumn: TKey;
  orderDirection: 'ASC' | 'DESC';
}

export interface IPaginatedResult<TEntity> {
  data: TEntity[];
  nextCursor: string | null;
  total: number;
}
