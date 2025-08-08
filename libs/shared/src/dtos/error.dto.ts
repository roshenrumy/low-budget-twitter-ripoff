import { IResponseError } from '../interfaces/response.interface';

export class ErrorDto implements IResponseError {
  code: string;
  message: string[];
}
