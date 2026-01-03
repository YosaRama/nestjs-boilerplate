import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Response } from 'express';
import { AppException } from '@/common/errors/app.exception';

@Catch()
export class AppExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    // ✅ Our custom exceptions
    if (exception instanceof AppException) {
      return response.status(exception.statusCode).json({
        success: false,
        details: exception.message,
        code: exception.statusCode,
        error_code: exception.errorCode,
      });
    }

    // ✅ NestJS HttpException (BadRequest, Unauthorized, etc)
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const res = exception.getResponse();

      return response.status(status).json({
        success: false,
        details:
          typeof res === 'string'
            ? res
            : typeof res === 'object' && res !== null && 'message' in res
              ? (res as { message: string }).message
              : 'Request error',
        code: status,
        error_code: 'HTTP_EXCEPTION',
      });
    }

    // ✅ Unknown / unhandled errors
    console.error(exception);

    return response.status(500).json({
      success: false,
      details: 'Internal server error',
      code: 500,
      error_code: 'INTERNAL_SERVER_ERROR',
    });
  }
}
