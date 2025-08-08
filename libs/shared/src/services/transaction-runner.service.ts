import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';

@Injectable()
export class TransactionRunnerService {
  public constructor(private readonly dataSource: DataSource) {}

  public async run<TReturnType>(
    callback: (manager: EntityManager) => Promise<TReturnType>,
  ): Promise<TReturnType> {
    return this.dataSource.transaction(async (manager) => {
      const result = await callback(manager);
      return result;
    });
  }
}
