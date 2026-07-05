import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ResourceNotFoundError } from '../../../common/errors/resource-not-found.error';
import {
  ClientRequest,
  ClientRequestSnapshot,
} from '../domain/entities/client-request.entity';
import {
  CLIENT_REQUEST_REPOSITORY,
  ClientRequestRepository,
} from './ports/client-request.repository';
import { ChangeClientRequestStatusCommand } from './commands/change-client-request-status.command';
import { CreateClientRequestCommand } from './commands/create-client-request.command';
import { QualifyClientRequestCommand } from './commands/qualify-client-request.command';
import { ListClientRequestsQuery } from './queries/list-client-requests.query';

@Injectable()
export class ClientRequestsService {
  constructor(
    @Inject(CLIENT_REQUEST_REPOSITORY)
    private readonly repository: ClientRequestRepository,
  ) {}

  async create(command: CreateClientRequestCommand): Promise<ClientRequestSnapshot> {
    const request = ClientRequest.create({
      id: randomUUID(),
      clientName: command.clientName,
      company: command.company,
      contactEmail: command.contactEmail,
      summary: command.summary,
      businessGoal: command.businessGoal,
      priority: command.priority,
      budgetRange: command.budgetRange,
      expectedLaunchDate: command.expectedLaunchDate
        ? new Date(command.expectedLaunchDate)
        : undefined,
    });

    await this.repository.save(request);
    return request.getSnapshot();
  }

  async list(query: ListClientRequestsQuery): Promise<ClientRequestSnapshot[]> {
    const requests = await this.repository.findMany(query);
    return requests.map((request) => request.getSnapshot());
  }

  async getById(id: string): Promise<ClientRequestSnapshot> {
    const request = await this.findExisting(id);
    return request.getSnapshot();
  }

  async qualify(
    id: string,
    command: QualifyClientRequestCommand,
  ): Promise<ClientRequestSnapshot> {
    const request = await this.findExisting(id);
    request.qualify(command);
    await this.repository.save(request);
    return request.getSnapshot();
  }

  async changeStatus(
    id: string,
    command: ChangeClientRequestStatusCommand,
  ): Promise<ClientRequestSnapshot> {
    const request = await this.findExisting(id);
    request.changeStatus(command);
    await this.repository.save(request);
    return request.getSnapshot();
  }

  private async findExisting(id: string): Promise<ClientRequest> {
    const request = await this.repository.findById(id);
    if (!request) {
      throw new ResourceNotFoundError('ClientRequest', id);
    }
    return request;
  }
}
