import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import type { Response } from 'express';
import { RequestWithId } from './request-id.middleware.js';

type ErrorBody = {
  statusCode: number;
  code: string;
  message: string;
  details?: unknown;
  requestId: string;
};

const statusCodes: Record<number, string> = {
  [HttpStatus.BAD_REQUEST]: 'BAD_REQUEST',
  [HttpStatus.UNAUTHORIZED]: 'UNAUTHORIZED',
  [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
  [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
  [HttpStatus.CONFLICT]: 'CONFLICT',
  [HttpStatus.TOO_MANY_REQUESTS]: 'TOO_MANY_REQUESTS',
  [HttpStatus.SERVICE_UNAVAILABLE]: 'SERVICE_UNAVAILABLE',
};

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const request = http.getRequest<RequestWithId>();
    const response = http.getResponse<Response>();
    const statusCode = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;
    const exceptionBody = exception instanceof HttpException
      ? exception.getResponse()
      : undefined;
    const body = typeof exceptionBody === 'object' && exceptionBody !== null
      ? exceptionBody as Record<string, unknown>
      : {};
    const isInternalError = statusCode >= HttpStatus.INTERNAL_SERVER_ERROR;

    const error: ErrorBody = {
      statusCode,
      code: isInternalError
        ? 'INTERNAL_SERVER_ERROR'
        : typeof body.code === 'string'
          ? body.code
          : statusCodes[statusCode] ?? 'HTTP_ERROR',
      message: isInternalError
        ? 'An unexpected server error occurred.'
        : typeof body.message === 'string'
          ? body.message
          : exception instanceof HttpException
            ? exception.message
            : 'Request failed.',
      requestId: request.requestId,
    };

    if (!isInternalError && body.details !== undefined) {
      error.details = body.details;
    }

    response.status(statusCode).json(error);
  }
}
