import type { NextFunction, Request, Response } from 'express';
import { requestIdMiddleware } from './request-id.middleware.js';

describe('requestIdMiddleware', () => {
  it('replaces unsafe incoming IDs before setting the response header', () => {
    const request = {
      header: vi.fn().mockReturnValue('bad\r\nid'),
    } as unknown as Request;
    const setHeader = vi.fn();
    const response = { setHeader } as unknown as Response;
    const next = vi.fn() as NextFunction;

    requestIdMiddleware(request, response, next);

    const [headerName, requestId] = setHeader.mock.calls[0];
    expect(headerName).toBe('x-request-id');
    expect(requestId).toMatch(/^[0-9a-f-]{36}$/i);
    expect((request as Request & { requestId: string }).requestId).toBe(requestId);
    expect(next).toHaveBeenCalledOnce();
  });
});
