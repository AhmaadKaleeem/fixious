import type { NextFunction, Request, Response } from 'express';
import { randomUUID } from 'node:crypto';

const requestIdPattern = /^[A-Za-z0-9._:-]{1,100}$/;

export type RequestWithId = Request & { requestId: string };

export function requestIdMiddleware(
  request: Request,
  response: Response,
  next: NextFunction,
) {
  const incomingId = request.header('x-request-id');
  const requestId = incomingId && requestIdPattern.test(incomingId)
    ? incomingId
    : randomUUID();

  (request as RequestWithId).requestId = requestId;
  response.setHeader('x-request-id', requestId);
  next();
}
