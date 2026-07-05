import { Module } from '@nestjs/common';
import { ClientRequestsService } from './application/client-requests.service';
import { CLIENT_REQUEST_REPOSITORY } from './application/ports/client-request.repository';
import { InMemoryClientRequestRepository } from './infrastructure/persistence/in-memory-client-request.repository';
import { ClientRequestsController } from './interfaces/http/client-requests.controller';

@Module({
  controllers: [ClientRequestsController],
  providers: [
    ClientRequestsService,
    {
      provide: CLIENT_REQUEST_REPOSITORY,
      useClass: InMemoryClientRequestRepository,
    },
  ],
})
export class ClientRequestsModule {}
