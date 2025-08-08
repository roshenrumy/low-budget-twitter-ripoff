// paginate-query-builder.ts
import { ObjectLiteral, SelectQueryBuilder } from 'typeorm';
import { Injectable, Logger } from '@nestjs/common';
import { IPaginateOpts, IPaginatedResult } from '../interfaces';

@Injectable()
export class PaginationHelperService {
  private readonly logger = new Logger(PaginationHelperService.name);

  private encodeCursor(cursor: string): string {
    return Buffer.from(cursor).toString('base64');
  }

  async paginate<TEntity extends ObjectLiteral, TKey extends keyof TEntity>(
    qb: SelectQueryBuilder<TEntity>,
    opts: IPaginateOpts<TKey>,
  ): Promise<IPaginatedResult<TEntity>> {
    const { limit, cursor, orderColumn, orderDirection } = opts;

    this.logger.log(`CURSOR`, cursor);

    const alias = qb.alias;

    const pageQb = qb.clone();
    const countQb = qb.clone();

    pageQb.orderBy(`${alias}.${orderColumn as string}`, orderDirection);

    if (cursor !== undefined && cursor !== null) {
      pageQb.andWhere(`${alias}.${orderColumn as string} <= :cursor`, {
        cursor,
      });
    }

    pageQb.take(limit + 1);

    const [data, total] = await Promise.all([
      pageQb.getMany(),
      countQb.getCount(),
    ]);

    this.logger.log('data', data);

    const nextCursor =
      data.length === limit + 1 ? data[data.length - 1][orderColumn] : null;

    if (!nextCursor) {
      return {
        data,
        total,
        nextCursor: null,
      };
    }

    const typeOfNextCursor = typeof nextCursor;

    if (
      typeOfNextCursor !== 'string' &&
      typeOfNextCursor !== 'boolean' &&
      typeOfNextCursor !== 'number' &&
      !((nextCursor as any) instanceof Date)
    ) {
      throw new Error('Cursor should be a string, boolean, number or a date');
    }

    let stringifiedCursor: string;

    if ((nextCursor as any) instanceof Date) {
      stringifiedCursor = (nextCursor as Date).toISOString();
    } else {
      stringifiedCursor = `${nextCursor}`;
    }

    const encodedCursor = this.encodeCursor(stringifiedCursor);

    return {
      data: data.slice(0, data.length - 1),
      nextCursor: encodedCursor,
      total,
    };
  }
}
