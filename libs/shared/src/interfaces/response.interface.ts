export interface IResponseError {
  code: string;
  message: string[];
}

export interface IPagination {
  limit: number;
  total: number;
  nextCursor: string | null;
}

export interface IMeta {
  requestId: string | null;
  timestamp: Date;
  service: string;
  pagination?: IPagination;
}

export interface IResponse<TData> {
  ok: boolean;
  data?: TData;
  error?: IResponseError;
  meta: IMeta;
}
