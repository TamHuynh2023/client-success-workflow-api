import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { ResourceNotFoundError } from '../errors/resource-not-found.error';
import { DomainError } from '../../modules/client-requests/domain/errors/domain-error';

@Catch(DomainError, ResourceNotFoundError)
export class BusinessExceptionFilter implements ExceptionFilter {
  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: DomainError | ResourceNotFoundError, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const httpContext = host.switchToHttp();
    const request = httpContext.getRequest<{ url?: string; raw?: { url?: string } }>();
    const statusCode =
      exception instanceof ResourceNotFoundError
        ? HttpStatus.NOT_FOUND
        : HttpStatus.UNPROCESSABLE_ENTITY;

    const responseBody = {
      statusCode,
      error: exception.name,
      code: exception.code,
      message: exception.message,
      path: request.url ?? request.raw?.url,
      timestamp: new Date().toISOString(),
      ...(exception instanceof DomainError && exception.details
        ? { details: exception.details }
        : {}),
    };

    httpAdapter.reply(httpContext.getResponse(), responseBody, statusCode);
  }
}
