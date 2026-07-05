import { INestApplication, ValidationPipe, VersioningType } from '@nestjs/common';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { Test } from '@nestjs/testing';
import { FastifyInstance } from 'fastify';
import { Server } from 'http';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { RequestPriority } from '../src/modules/client-requests/domain/enums/request-priority.enum';
import { RequestStatus } from '../src/modules/client-requests/domain/enums/request-status.enum';

interface ClientRequestApiResponse {
  readonly id: string;
  readonly status: RequestStatus;
  readonly timeline: unknown[];
}

describe('Client requests API (e2e)', () => {
  let app: INestApplication;
  let httpServer: Server;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication(new FastifyAdapter());
    app.setGlobalPrefix('api');
    app.enableVersioning({
      type: VersioningType.URI,
      defaultVersion: '1',
    });
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
    const fastifyInstance = app.getHttpAdapter().getInstance() as FastifyInstance;
    await fastifyInstance.ready();
    httpServer = app.getHttpServer() as Server;
  });

  afterAll(async () => {
    await app.close();
  });

  it('captures, qualifies, and starts a client request', async () => {
    const createResponse = await request(httpServer)
      .post('/api/v1/client-requests')
      .send({
        clientName: 'Linh Nguyen',
        company: 'Northwind Retail',
        contactEmail: 'linh@northwind.example',
        summary: 'Launch a B2B ordering portal',
        businessGoal: 'Reduce manual order handling by 40%',
        priority: RequestPriority.HIGH,
      })
      .expect(201);

    const createdBody = createResponse.body as ClientRequestApiResponse;
    const requestId = createdBody.id;

    await request(httpServer)
      .patch(`/api/v1/client-requests/${requestId}/qualify`)
      .send({
        owner: 'Nina Tran',
        discoveryNotes: 'Scope is clear and team is ready to estimate.',
        estimatedValue: 42000,
      })
      .expect(200);

    const statusResponse = await request(httpServer)
      .patch(`/api/v1/client-requests/${requestId}/status`)
      .send({
        nextStatus: RequestStatus.IN_PROGRESS,
        reason: 'Delivery squad assigned.',
        actor: 'Nina Tran',
      })
      .expect(200);
    const statusBody = statusResponse.body as ClientRequestApiResponse;

    expect(statusBody.status).toBe(RequestStatus.IN_PROGRESS);
    expect(statusBody.timeline).toHaveLength(3);
  });

  it('returns a business error for invalid workflow transition', async () => {
    const createResponse = await request(httpServer)
      .post('/api/v1/client-requests')
      .send({
        clientName: 'An Pham',
        company: 'Contoso Services',
        contactEmail: 'an@contoso.example',
        summary: 'Improve support ticket visibility',
        businessGoal: 'Reduce escalations through better reporting',
        priority: RequestPriority.MEDIUM,
      })
      .expect(201);
    const createdBody = createResponse.body as ClientRequestApiResponse;

    await request(httpServer)
      .patch(`/api/v1/client-requests/${createdBody.id}/status`)
      .send({
        nextStatus: RequestStatus.CLOSED,
        reason: 'Invalid early close.',
        actor: 'Nina Tran',
      })
      .expect(422);
  });
});
