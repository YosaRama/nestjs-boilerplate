interface AppExceptionParams {
  message: string;
  statusCode: number;
  errorCode: string;
}

export abstract class AppException extends Error {
  readonly statusCode: number;
  readonly errorCode: string;

  protected constructor({
    message,
    statusCode,
    errorCode,
  }: AppExceptionParams) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
  }
}
