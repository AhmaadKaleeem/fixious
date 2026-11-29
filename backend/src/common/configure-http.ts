import { BadRequestException, INestApplication, ValidationPipe } from '@nestjs/common';
import { ValidationError } from 'class-validator';
import { ApiExceptionFilter } from './api-exception.filter.js';
import { requestIdMiddleware } from './request-id.middleware.js';

function validationDetails(errors: ValidationError[]) {
  return errors.flatMap((error) =>
    Object.values(error.constraints ?? {}).map((message) => ({
      field: error.property,
      message,
    })),
  );
}

export function configureHttp(app: INestApplication) {
  app.use(requestIdMiddleware);
  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors) => new BadRequestException({
        code: 'VALIDATION_ERROR',
        message: 'Please correct the highlighted fields.',
        details: validationDetails(errors),
      }),
    }),
  );
  app.useGlobalFilters(new ApiExceptionFilter());
}
