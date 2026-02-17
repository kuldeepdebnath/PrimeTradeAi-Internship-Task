import { ApiException } from "./ApiException";

export class AuthException extends ApiException {
  constructor(statusCode: number, message = "Unauthorized", data: any = null) {
    super(statusCode, message, data);
  }
}
