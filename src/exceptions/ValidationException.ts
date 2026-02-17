import { ApiException } from "./ApiException";

export class ValidationException extends ApiException {
  constructor(
    statusCode: number,
    message = "Validation Error",
    data: any = null
  ) {
    super(statusCode, message, data);
  }
}
