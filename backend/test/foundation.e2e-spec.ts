import {
  Body,
  Controller,
  Get,
  InternalServerErrorException,
  Module,
  Post,
} from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { IsString, MinLength } from 'class-validator';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { configureHttp } from '../src/common/configure-http.js';

class ProbeDto {
  @IsString()
  @MinLength(3)
  name!: string;
}

@Controller('foundation-probe')
class FoundationProbeController {
  @Post()
  create(@Body() body: ProbeDto) {
    return body;
  }

  @Get('failure')
  fail() {
    throw new InternalServerErrorException('database credential leaked');
  }
}

@Module({
  imports: [AppModule],
  controllers: [FoundationProbeController],
})
class FoundationE2eModule {}

describe('Foundation HTTP API', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [FoundationE2eModule],
    }).compile();

    app = moduleRef.createNestApplication();
    configureHttp(app);
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('serves liveness under the versioned API with a propagated request ID', async () => {
    await request(app.getHttpServer())
      .get('/api/v1/health/live')
      .set('x-request-id', 'review-request-17')
      .expect(200)
      .expect('x-request-id', 'review-request-17')
      .expect({ status: 'ok' });
  });

  it('reports PostgreSQL readiness without exposing diagnostics', async () => {
    await request(app.getHttpServer())
      .get('/api/v1/health/ready')
      .expect(200)
      .expect({ status: 'ok' });
  });

  it('returns the structured validation error contract', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/foundation-probe')
      .set('x-request-id', 'validation-request-1')
      .send({ name: 'a', unexpected: true })
      .expect(400);

    expect(response.body).toMatchObject({
      statusCode: 400,
      code: 'VALIDATION_ERROR',
      message: 'Please correct the highlighted fields.',
      requestId: 'validation-request-1',
    });
    expect(response.body.details).toEqual(expect.arrayContaining([
      { field: 'name', message: 'name must be longer than or equal to 3 characters' },
      { field: 'unexpected', message: 'property unexpected should not exist' },
    ]));
  });

  it('hides internal exception details in structured server errors', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/foundation-probe/failure')
      .expect(500);

    expect(response.body).toMatchObject({
      statusCode: 500,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected server error occurred.',
    });
    expect(JSON.stringify(response.body)).not.toContain('database credential leaked');
  });
});
