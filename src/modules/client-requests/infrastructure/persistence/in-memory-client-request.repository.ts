import { Injectable } from '@nestjs/common';
import { ClientRequest } from '../../domain/entities/client-request.entity';
import {
  ClientRequestFilters,
  ClientRequestRepository,
} from '../../application/ports/client-request.repository';

@Injectable()
export class InMemoryClientRequestRepository implements ClientRequestRepository {
  private readonly records = new Map<string, ClientRequest>();

  save(request: ClientRequest): Promise<void> {
    this.records.set(request.getSnapshot().id, request);
    return Promise.resolve();
  }

  findById(id: string): Promise<ClientRequest | undefined> {
    return Promise.resolve(this.records.get(id));
  }

  findMany(filters: ClientRequestFilters = {}): Promise<ClientRequest[]> {
    const requests = Array.from(this.records.values()).filter((request) => {
      const snapshot = request.getSnapshot();

      if (filters.status && snapshot.status !== filters.status) {
        return false;
      }
      if (filters.priority && snapshot.priority !== filters.priority) {
        return false;
      }
      if (filters.owner && snapshot.owner !== filters.owner) {
        return false;
      }

      return true;
    });
    return Promise.resolve(requests);
  }
}
